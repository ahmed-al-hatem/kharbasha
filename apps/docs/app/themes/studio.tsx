"use client";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import {
  contrast,
  themeCss,
  themes,
  type SeedName,
  type ThemeDefinition,
} from "@kharbasha/tokens/themes";
import {
  Badge,
  Button,
  Card,
  Collapsible,
  Icon,
  Input,
  Label,
  RadioGroup,
  Tabs,
  Typography,
  useTheme,
} from "@kharbasha/ui";
import { Moon, RotateCcw, Undo2 } from "lucide-react";
import { Snippet } from "../copy";
import { Preview } from "./preview";
import {
  buildTheme,
  deserialize,
  edit,
  fromQuery,
  initial,
  isCustom,
  NAME,
  parseHex,
  preset,
  serialize,
  THEME_STORE,
  toQuery,
  type Choice,
} from "./state";

const main: [SeedName, string][] = [
  ["paper", "Paper"],
  ["card", "Card"],
  ["ink", "Ink"],
  ["marker", "Marker"],
  ["note", "Sticky note"],
  ["blue", "Blue, links"],
  ["red", "Red, errors"],
];
const more: [SeedName, string][] = [
  ["pencil", "Pencil, quiet text"],
  ["border", "Border"],
  ["faint", "Faint lines"],
  ["shadow", "Shadow"],
  ["note-yellow", "Yellow note"],
  ["note-pink", "Pink note"],
  ["note-blue", "Blue note"],
  ["note-green", "Green note"],
  ["note-orange", "Orange note"],
  ["note-purple", "Purple note"],
];
/** Label, text token, surface token. */
const pairs = [
  ["Text on paper", "ink", "paper"],
  ["Text on a card", "ink", "card"],
  ["Quiet text", "muted-foreground", "paper"],
  ["Link", "link", "card"],
  ["Error text", "red", "card"],
  ["Button", "primary-foreground", "primary"],
  ["Destructive button", "destructive-foreground", "destructive"],
  ["Sticky note", "accent-foreground", "accent"],
] as const;
const alerts = ["info", "success", "warning", "error"] as const;

function Heading({ children }: { children: string }) {
  return (
    <Typography variant="title" asChild>
      <h2 id={children.toLowerCase().replaceAll(" ", "-")}>{children}</h2>
    </Typography>
  );
}

function Tile({ theme, onPress }: { theme: ThemeDefinition; onPress: () => void }) {
  const { dark } = theme;
  return (
    <label
      className="tile"
      // Each tile carries its own theme, whatever the site is using.
      style={Object.fromEntries(Object.entries(dark).map(([key, value]) => ["--" + key, value]))}
    >
      <span className="tile-page" aria-hidden="true">
        <span className="tile-marker" />
        <span className="tile-card">
          <span className="tile-ink" />
          <span className="tile-ink" />
          <span className="tile-link" />
        </span>
        <span className="tile-note" />
      </span>
      <span className="tile-name">
        <RadioGroup.Item value={theme.name} onClick={onPress} />
        <span>
          <strong>{theme.label}</strong>
          <span lang="ar" dir="rtl">
            {theme.labelAr}
          </span>
        </span>
      </span>
    </label>
  );
}

function SeedField({
  label,
  asked,
  used,
  follows,
  onEdit,
}: {
  label: string;
  /** The seed as chosen. Undefined when it comes from the paper. */
  asked?: string;
  /** The color the theme ends up with. */
  used: string;
  follows: boolean;
  onEdit: (color: string) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const value = asked ?? used;
  const invalid = draft !== null && !parseHex(draft);
  const adjusted = !!asked && asked !== used;
  const verb = contrast(used, "#000000") > contrast(value, "#000000") ? "Lifted" : "Darkened";
  const hint = invalid
    ? "Use six hex digits, such as #1a2036. The last valid color stays on."
    : adjusted
      ? verb + " to " + used + " for contrast"
      : follows
        ? "Follows the paper"
        : "";
  return (
    <div className="seed">
      <Label size="sm" htmlFor={id}>
        {label}
      </Label>
      <div className="seed-inputs" dir="ltr">
        <input
          type="color"
          aria-label={label + " color picker"}
          value={value}
          onChange={(event) => {
            setDraft(null);
            onEdit(event.currentTarget.value.toLowerCase());
          }}
        />
        <Input
          id={id}
          variant="compact"
          size="sm"
          className="font-mono text-code"
          autoComplete="off"
          spellCheck={false}
          maxLength={7}
          value={draft ?? value}
          invalid={invalid}
          aria-describedby={hint ? id + "hint" : undefined}
          onValueChange={(text) => {
            setDraft(text);
            const color = parseHex(text);
            if (color) onEdit(color);
          }}
          onBlur={() => {
            if (!invalid) setDraft(null);
          }}
        />
      </div>
      <p id={id + "hint"} className="seed-hint" data-invalid={invalid || undefined} aria-live="polite">
        {hint}
      </p>
    </div>
  );
}

export function Studio() {
  const id = useId();
  const { resolvedTheme, setTheme } = useTheme();
  const [choice, setChoice] = useState<Choice>(initial);
  const [discarded, setDiscarded] = useState<Choice | null>(null);
  const [message, setMessage] = useState("");
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");
  // Remounts the color fields, so abandoned drafts go away with the old colors.
  const [round, setRound] = useState(0);
  const theme = buildTheme(choice);
  const custom = isCustom(choice);
  const base = preset(choice.base) ?? themes[0];
  const isDark = resolvedTheme === "dark";

  function apply(next: Choice) {
    setChoice(next);
    const raw = serialize(next, buildTheme(next).tokens);
    window.khPaintTheme?.(raw);
    try {
      if (raw) localStorage.setItem(THEME_STORE, raw);
      else localStorage.removeItem(THEME_STORE);
    } catch {
      /* Storage may be unavailable. The theme lasts until the page reloads. */
    }
  }
  /** A theme is only visible in dark mode, so choosing one turns it on. */
  function show(next: Choice, text: string) {
    apply(next);
    if (!isDark) setTheme("dark");
    setMessage(text + (isDark ? "" : " Switched to dark mode."));
  }

  const start = useRef(() => {
    const shared = fromQuery(location.search);
    let raw = null;
    try {
      raw = localStorage.getItem(THEME_STORE);
    } catch {
      /* Storage may be unavailable. Start from the default theme. */
    }
    // Saving again also refreshes colors stored by an older version of the site.
    if (shared) {
      apply(shared);
      setTheme("dark");
      setMessage("Loaded the theme from the link.");
      history.replaceState(history.state, "", location.pathname + location.hash);
    } else if (raw) apply(deserialize(raw));
    setOrigin(location.origin);
  });
  useLayoutEffect(() => start.current(), []);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== THEME_STORE && event.key !== null) return;
      setChoice(deserialize(event.key ? event.newValue : null));
      setDiscarded(null);
      setMessage("");
      setRound((n) => n + 1);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function pick(name: string) {
    setDiscarded(custom ? choice : null);
    setRound((n) => n + 1);
    show({ ...choice, base: name, edits: {} }, (preset(name)?.label ?? name) + " is on across the site.");
  }
  function restore(previous: Choice) {
    setDiscarded(null);
    setRound((n) => n + 1);
    show(previous, "Your colors are back.");
  }
  function change(key: SeedName, color: string) {
    setDiscarded(null);
    if (!isDark) setTheme("dark");
    setMessage("");
    apply(edit(choice, key, color));
  }
  const fields = (list: [SeedName, string][]) => (
    <div className="seeds" key={round}>
      {list.map(([key, label]) => (
        <SeedField
          key={key}
          label={label}
          asked={theme.seeds[key]}
          used={theme.used(key)}
          follows={!theme.seeds[key]}
          onEdit={(color) => change(key, color)}
        />
      ))}
    </div>
  );

  const weakest = [...alerts].sort(
    (a, b) =>
      contrast(theme.tokens[a], theme.tokens[a + "-foreground"]) -
      contrast(theme.tokens[b], theme.tokens[b + "-foreground"]),
  )[0];
  const name = nameDraft ?? choice.name;
  const badName = !NAME.test(name);
  const file = custom ? choice.name : base.name;
  const command = custom
    ? "npx kharbasha@latest theme ./" + choice.name + ".json"
    : "npx kharbasha@latest theme " + base.name;
  const json = JSON.stringify({ name: file, seeds: theme.seeds }, null, 2);

  return (
    <div className="studio">
      <section aria-labelledby="pick-a-theme">
        <Heading>Pick a theme</Heading>
        <RadioGroup
          className="tiles"
          orientation="horizontal"
          aria-labelledby="pick-a-theme"
          value={choice.base}
          onValueChange={pick}
        >
          {themes.map((item) => (
            <Tile
              key={item.name}
              theme={item}
              // The checked tile fires no change, but it should still turn dark mode on.
              onPress={() => item.name === choice.base && !isDark && show(choice, item.label + " is on.")}
            />
          ))}
        </RadioGroup>
        <div className="studio-status">
          <p role="status">
            {message || "Themes color dark mode, so picking one turns it on."}
          </p>
          {discarded && (
            <Button size="sm" variant="ghost" onClick={() => restore(discarded)}>
              <Icon icon={Undo2} directional />
              Bring back my colors
            </Button>
          )}
          {resolvedTheme === "light" && (
            <Button size="sm" variant="ghost" onClick={() => setTheme("dark")}>
              <Icon icon={Moon} />
              Turn on dark mode
            </Button>
          )}
        </div>
      </section>

      <div className="bench">
        <section aria-labelledby="customize">
          <div className="line">
            <Heading>Customize</Heading>
            <Button
              size="sm"
              variant="ghost"
              disabled={!custom}
              onClick={() => {
                setDiscarded(choice);
                setRound((n) => n + 1);
                show({ ...choice, edits: {} }, "Back to " + base.label + ".");
              }}
            >
              <Icon icon={RotateCcw} />
              Reset
            </Button>
          </div>
          <p>
            Starting from <strong>{base.label}</strong>. Change the paper and the colors that follow
            it are mixed again.
          </p>
          {fields(main)}
          <Collapsible size="sm">
            <Collapsible.Trigger>More colors</Collapsible.Trigger>
            <Collapsible.Content>{fields(more)}</Collapsible.Content>
          </Collapsible>
        </section>
        <section aria-labelledby="preview" className="bench-preview">
          <div className="line">
            <Heading>Preview</Heading>
            <Badge variant={custom ? "default" : "outline"}>
              {resolvedTheme === "light" ? "Light mode" : custom ? base.label + ", edited" : base.label}
            </Badge>
          </div>
          <Preview />
        </section>
        <section aria-labelledby="contrast">
          <Heading>Contrast</Heading>
          <p>Dark mode text needs at least 4.5∶1.</p>
          <ul className="ratios">
            {[...pairs, ["Least readable alert", weakest + "-foreground", weakest]].map(([label, text, surface]) => {
              const ratio = contrast(theme.tokens[text], theme.tokens[surface]);
              return (
                <li key={label}>
                  <span
                    aria-hidden="true"
                    style={{ color: theme.tokens[text], backgroundColor: theme.tokens[surface] }}
                  >
                    Aa
                  </span>
                  {label}
                  <bdi dir="ltr">
                    {(Math.floor(ratio * 10) / 10).toFixed(1)}∶1 {ratio >= 4.5 ? "AA" : "Below AA"}
                  </bdi>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section aria-labelledby="take-it-home">
        <Heading>Take it home</Heading>
        {custom && (
          <div className="grid justify-items-start gap-2">
            <Label size="sm" htmlFor={id + "name"}>
              Theme name
            </Label>
            <Input
              id={id + "name"}
              size="sm"
              dir="ltr"
              className="max-w-xs font-mono text-code"
              autoComplete="off"
              spellCheck={false}
              value={name}
              invalid={badName}
              aria-describedby={badName ? id + "bad" : undefined}
              onValueChange={(text) => {
                setNameDraft(text);
                if (NAME.test(text)) apply({ ...choice, name: text });
              }}
            />
            <p id={id + "bad"} className="seed-hint" data-invalid={badName || undefined} aria-live="polite">
              {badName && "Start with a small letter, then use small letters, digits and dashes."}
            </p>
          </div>
        )}
        <Card size="md">
          <Tabs defaultValue="command" size="sm">
            <Tabs.List aria-label="Ways to use this theme">
              <Tabs.Trigger value="command">CLI</Tabs.Trigger>
              <Tabs.Trigger value="css">CSS</Tabs.Trigger>
              <Tabs.Trigger value="json">JSON</Tabs.Trigger>
              <Tabs.Trigger value="link">Link</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="command" className="take">
              <p>
                {custom ? (
                  <>
                    Save the <strong>JSON</strong> tab as <code>{choice.name}.json</code> in your
                    project root, then run this there.
                  </>
                ) : (
                  "Run this in the root of a project that already uses the kit."
                )}
              </p>
              <Snippet value={command} />
            </Tabs.Content>
            <Tabs.Content value="css" className="take">
              <p>
                Without the CLI, save this as <code>theme.css</code> and import it after{" "}
                <code>tokens.css</code>.
              </p>
              <Snippet value={themeCss(theme.tokens)} />
            </Tabs.Content>
            <Tabs.Content value="json" className="take">
              <p>
                The colors you chose. The CLI fills in the rest from <code>{file}.json</code>.
              </p>
              <Snippet value={json} />
            </Tabs.Content>
            <Tabs.Content value="link" className="take">
              <p>Anyone who opens this link sees the same colors.</p>
              <Snippet value={origin + "/themes" + toQuery(choice)} />
            </Tabs.Content>
          </Tabs>
        </Card>
      </section>
    </div>
  );
}
