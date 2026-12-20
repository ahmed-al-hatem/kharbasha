import type tokens from "./tokens.json";

type TokenSet = typeof tokens;
type RequiredRole =
  | "background" | "foreground" | "primary" | "secondary" | "muted" | "accent"
  | "destructive" | "border" | "input" | "ring" | "success" | "warning"
  | "info" | "error";
type Roles = Record<RequiredRole | `${RequiredRole}-foreground`, string>;
type BothThemes = {
  light: Roles & Record<keyof TokenSet["dark"], string>;
  dark: Roles & Record<keyof TokenSet["light"], string>;
  scale: Record<"spacing" | "font-hand" | "font-text" | "font-mono" | "radius-paper" | "shadow-paper", string>;
  derived: Record<"light" | "dark" | "scale", string[]>;
};

export type ValidateTokens<T extends BothThemes = TokenSet> = T;
