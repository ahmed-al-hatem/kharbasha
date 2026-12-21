import { DARK_QUERY, THEME_KEY } from "./theme"

// Keep this parser-blocking script static. No user-controlled strings enter its body.
const bootstrap = `(function(){
var value, root=document.documentElement;
try {value=localStorage.getItem("${THEME_KEY}")} catch {}
var dark=value==="dark" || (value!=="light" && !!window.matchMedia?.("${DARK_QUERY}").matches);
root.classList.toggle("dark", dark);
root.style.colorScheme=dark?"dark":"light";
})();`

export function ThemeScript({ nonce }: { nonce?: string }) {
  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: bootstrap }} />
}
