"use client";
import dynamic from "next/dynamic";
const demos: Record<string, React.ComponentType> = {
  "label": dynamic(() => import("../../../examples/label")),
  "textarea": dynamic(() => import("../../../examples/textarea")),
  "checkbox": dynamic(() => import("../../../examples/checkbox")),
  "radio-group": dynamic(() => import("../../../examples/radio-group")),
  "switch": dynamic(() => import("../../../examples/switch")),
  select: dynamic(() => import("../../../examples/select")),
  "dropdown-menu": dynamic(() => import("../../../examples/dropdown-menu")),
  accordion: dynamic(() => import("../../../examples/accordion")),
  alert: dynamic(() => import("../../../examples/alert")),
  "aspect-ratio": dynamic(() => import("../../../examples/aspect-ratio")),
  avatar: dynamic(() => import("../../../examples/avatar")),
  badge: dynamic(() => import("../../../examples/badge")),
  breadcrumb: dynamic(() => import("../../../examples/breadcrumb")),
  button: dynamic(() => import("../../../examples/button")),
  "button-group": dynamic(() => import("../../../examples/button-group")),
  card: dynamic(() => import("../../../examples/card")),
  collapsible: dynamic(() => import("../../../examples/collapsible")),
  dialog: dynamic(() => import("../../../examples/dialog")),
  drawer: dynamic(() => import("../../../examples/drawer")),
  "icon-button": dynamic(() => import("../../../examples/icon-button")),
  input: dynamic(() => import("../../../examples/input")),
  "input-otp": dynamic(() => import("../../../examples/input-otp")),
  kbd: dynamic(() => import("../../../examples/kbd")),
  menubar: dynamic(() => import("../../../examples/menubar")),
  "navigation-menu": dynamic(() => import("../../../examples/navigation-menu")),
  progress: dynamic(() => import("../../../examples/progress")),
  "scroll-area": dynamic(() => import("../../../examples/scroll-area")),
  separator: dynamic(() => import("../../../examples/separator")),
  sidebar: dynamic(() => import("../../../examples/sidebar")),
  table: dynamic(() => import("../../../examples/table")),
  tabs: dynamic(() => import("../../../examples/tabs")),
  toast: dynamic(() => import("../../../examples/toast")),
  "toggle-group": dynamic(() => import("../../../examples/toggle-group")),
  tooltip: dynamic(() => import("../../../examples/tooltip")),
  typography: dynamic(() => import("../../../examples/typography")),
};
export function Demo({ slug }: { slug: string }) {
  const Example = demos[slug];
  return <Example />;
}
