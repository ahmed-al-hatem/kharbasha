export const groups = {
  Inputs: [
    "button",
    "button-group",
    "icon-button",
    "input",
    "input-otp",
    "textarea",
    "label",
    "checkbox",
    "radio-group",
    "switch",
    "select",
    "toggle-group",
  ],
  Display: [
    "alert",
    "avatar",
    "badge",
    "card",
    "kbd",
    "progress",
    "separator",
    "skeleton",
    "spinner",
    "table",
    "typography",
  ],
  Overlays: [
    "dialog",
    "drawer",
    "dropdown-menu",
    "menubar",
    "toast",
    "tooltip",
  ],
  Navigation: [
    "accordion",
    "aspect-ratio",
    "breadcrumb",
    "collapsible",
    "navigation-menu",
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
  ...slugs.map((s) => ["/components/" + s, label(s)]),
  ["/blocks", "Blocks"],
];
export const origin = process.env.DOCS_ORIGIN || "http://localhost:3000";
