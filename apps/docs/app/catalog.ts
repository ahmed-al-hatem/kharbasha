export const groups = {
  Inputs: [
    "button",
    "button-group",
    "icon-button",
    "calendar",
    "date-picker",
    "date-range-picker",
    "file-upload",
    "input",
    "input-otp",
    "textarea",
    "label",
    "checkbox",
    "combobox",
    "radio-group",
    "switch",
    "select",
    "slider",
    "toggle",
    "toggle-group",
    "field",
  ],
  Display: [
    "alert",
    "avatar",
    "badge",
    "card",
    "empty-state",
    "kbd",
    "progress",
    "separator",
    "skeleton",
    "spinner",
    "table",
    "typography",
  ],
  Overlays: [
    "alert-dialog",
    "command",
    "context-menu",
    "dialog",
    "drawer",
    "dropdown-menu",
    "hover-card",
    "menubar",
    "popover",
    "sheet",
    "toast",
    "tooltip",
  ],
  Navigation: [
    "accordion",
    "aspect-ratio",
    "breadcrumb",
    "collapsible",
    "navigation-menu",
    "pagination",
    "resizable",
    "scroll-area",
    "sidebar",
    "tabs",
  ],
};
export const slugs = Object.values(groups).flat();
export const label = (slug: string) =>
  slug
    .split("-")
    .map((v) =>
      v === "otp"
        ? "OTP"
        : v === "kbd"
          ? "Kbd"
          : v[0].toUpperCase() + v.slice(1),
    )
    .join(" ");
export const pages = [
  ["/guide", "Getting started"],
  ["/foundations", "Foundations"],
  ["/themes", "Themes"],
  ...slugs.map((s) => ["/components/" + s, label(s)]),
  ["/blocks", "Blocks"],
];
// DOCS_ORIGIN is set for Production on Vercel. Previews fall back to their branch URL.
const vercelHost = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
export const origin =
  process.env.DOCS_ORIGIN || (vercelHost ? "https://" + vercelHost : "http://localhost:3000");
