import {
  createDark,
  defaultTheme,
  seedNames,
  themes,
  type DarkTokens,
  type SeedName,
  type Seeds,
} from "@kharbasha/tokens/themes";

/** A preset plus the colors changed on top of it. */
export type Choice = {
  base: string;
  edits: Partial<Record<SeedName, string>>;
  name: string;
};

export const THEME_STORE = "kharbasha-docs-theme";
export const HEX = /^#[\da-f]{6}$/;
export const NAME = /^[a-z][a-z0-9-]*$/;
export const initial: Choice = { base: defaultTheme, edits: {}, name: "my-theme" };

/** Seeds that follow paper until they are edited. */
const followsPaper: SeedName[] = ["card", "ink", "pencil", "border", "faint", "shadow"];

/** The generated token each seed ends up in. */
const tokenOf: Partial<Record<SeedName, string>> = {
  card: "paper-2",
  shadow: "shadow-ink",
  marker: "primary",
  note: "accent",
};

export const preset = (name: string) => themes.find((theme) => theme.name === name);
export const isCustom = ({ edits }: Choice) => Object.keys(edits).length > 0;

/** Accepts #rrggbb with or without the hash. Returns null for anything else. */
export function parseHex(value: unknown) {
  if (typeof value !== "string") return null;
  const color = "#" + value.trim().replace(/^#/, "").toLowerCase();
  return HEX.test(color) ? color : null;
}

export function resolveSeeds({ base, edits }: Choice): Seeds {
  const seeds: Seeds = { ...(preset(base) ?? themes[0]).seeds };
  if (edits.paper) for (const key of followsPaper) delete seeds[key];
  return { ...seeds, ...edits };
}

/** Record an edit. A value equal to the preset's own color is no longer an edit. */
export function edit(choice: Choice, key: SeedName, color: string): Choice {
  const edits = { ...choice.edits, [key]: color };
  const own = preset(choice.base)?.seeds[key];
  const derived = !!edits.paper && followsPaper.includes(key);
  if (own === color && !derived) delete edits[key];
  return { ...choice, edits };
}

export function buildTheme(choice: Choice) {
  const seeds = resolveSeeds(choice);
  const tokens = createDark(seeds);
  const used = (key: SeedName) => tokens[tokenOf[key] ?? key];
  return { seeds, tokens, used };
}

function clean(base: unknown, entries: [string, unknown][], name: unknown): Choice {
  const choice: Choice = {
    base: preset(String(base))?.name ?? defaultTheme,
    edits: {},
    name: typeof name === "string" && NAME.test(name) ? name : initial.name,
  };
  for (const [key, value] of entries) {
    const color = parseHex(value);
    if (color && (seedNames as string[]).includes(key)) choice.edits[key as SeedName] = color;
  }
  return choice;
}

/** null when the query holds no theme. Unknown keys and invalid colors are dropped. */
export function fromQuery(search: string): Choice | null {
  const query = new URLSearchParams(search);
  const known = ["theme", ...seedNames];
  if (!known.some((key) => query.has(key))) return null;
  return clean(query.get("theme"), [...query], query.get("name"));
}

export function toQuery(choice: Choice) {
  const query = new URLSearchParams({ theme: choice.base });
  if (isCustom(choice)) query.set("name", choice.name);
  for (const [key, color] of Object.entries(choice.edits)) query.set(key, color.slice(1));
  return "?" + query;
}

/** null means the default theme, which needs no stored colors. */
export function serialize(choice: Choice, tokens: DarkTokens) {
  if (choice.base === defaultTheme && !isCustom(choice)) return null;
  return JSON.stringify({ ...choice, tokens });
}

export function deserialize(raw: string | null): Choice {
  try {
    const { base, edits, name } = JSON.parse(raw ?? "");
    return clean(base, Object.entries(edits ?? {}), name);
  } catch {
    return initial;
  }
}

/**
 * Runs in the head before first paint, so a stored theme never flashes the default.
 * The body is static. Stored text is untrusted: only known token names with hex
 * values reach the stylesheet. It also repaints when another tab changes the theme.
 */
export const themeBootstrap = `(function(){
var key=${JSON.stringify(THEME_STORE)}, names=${JSON.stringify(Object.keys(themes[0].dark))};
var hex=/^#[\\da-f]{6}(?:[\\da-f]{2})?$/;
function paint(raw){
var css="", node=document.getElementById("kh-docs-theme");
try {
var tokens=JSON.parse(raw).tokens;
names.forEach(function(name){
var value=tokens[name];
if(typeof value==="string" && hex.test(value)) css+="--"+name+":"+value+";";
});
} catch {css=""}
if(!css){if(node) node.remove();return}
if(!node){node=document.createElement("style");node.id="kh-docs-theme";document.head.appendChild(node)}
node.textContent=":root.dark{"+css+"}";
}
function read(){try {return localStorage.getItem(key)} catch {return null}}
window.khPaintTheme=paint;
addEventListener("storage",function(event){if(event.key===key||event.key===null) paint(read())});
paint(read());
})();`;

declare global {
  interface Window {
    khPaintTheme?: (raw: string | null) => void;
  }
}
