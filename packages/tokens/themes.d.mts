export type SeedName =
  | "paper" | "card" | "ink" | "pencil" | "border" | "faint" | "shadow" | "marker" | "note"
  | "blue" | "red" | "note-yellow" | "note-pink" | "note-blue" | "note-green"
  | "note-orange" | "note-purple";
export type Seeds = Partial<Record<SeedName, string>> & { paper: string; marker: string };
export type DarkTokens = Record<string, string>;
export type ThemeDefinition = {
  name: string;
  label: string;
  labelAr: string;
  seeds: Seeds;
  dark: DarkTokens;
};
export const seedNames: SeedName[];
export const themes: ThemeDefinition[];
export const defaultTheme: string;
/** Throws on unknown keys, invalid colors, or a missing paper or marker. */
export function createDark(seeds: Seeds): DarkTokens;
export function themeCss(dark: DarkTokens, selector?: string): string;
export function contrast(a: string, b: string): number;
export function composite(color: string, surface: string): string;
