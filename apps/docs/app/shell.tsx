"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  ThemeProvider,
  DirectionProvider,
  LocaleProvider,
  useTheme,
  Icon,
  IconButton,
  Kbd,
  Button,
  Sidebar,
  Dialog,
  Input,
  Card,
  Typography,
} from "@kharbasha/ui";
import {
  ArrowRight,
  ArrowLeft,
  Search,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  PenTool,
} from "lucide-react";
import { pages, label, groups } from "./catalog";

function SearchBox() {
  const [open, toggle] = useState(false),
    [q, change] = useState("");
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle((v) => !v);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const [index, setIndex] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!open || Object.keys(index).length) return;
    const request = new AbortController();
    fetch("/search.json", { signal: request.signal })
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => {
        /* Titles remain searchable offline. */
      });
    return () => request.abort();
  }, [open, index]);
  const query = q.trim().toLowerCase();
  const titleMatch = ([href, t]: string[]) =>
    (href + " " + t).toLowerCase().includes(query);
  const results = [
    ...pages.filter(titleMatch),
    ...pages.filter(
      (page) => !titleMatch(page) && index[page[0]]?.includes(query),
    ),
  ];
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        toggle(v);
        change("");
      }}
    >
      <Dialog.Trigger asChild>
        <Button
          variant="secondary"
          size="sm"
          aria-label="Search ⌘ K"
          className="find"
        >
          <Icon icon={Search} />
          <span className="wide">Search</span>
          <Kbd className="wide">⌘ K</Kbd>
        </Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <div className="line">
          <Dialog.Title>Search documentation</Dialog.Title>
          <Dialog.Close asChild>
            <IconButton aria-label="Close search">
              <Icon icon={X} />
            </IconButton>
          </Dialog.Close>
        </div>
        <Dialog.Description>Find a component or guide</Dialog.Description>
        <Input
          autoFocus
          aria-label="Filter results"
          value={q}
          onValueChange={change}
          placeholder="Try “button”"
          onKeyDown={(e) => {
            if (e.key === "Enter")
              document.querySelector<HTMLAnchorElement>(".results a")?.click();
          }}
        />
        <div className="results" aria-live="polite">
          {results.map(([href, name]) => (
            <Link
              href={href}
              key={href}
              onClick={() => {
                toggle(false);
                change("");
              }}
            >
              {name}
            </Link>
          ))}
          {!results.length && <p>No matches. Try a shorter name.</p>}
        </div>
      </Dialog.Content>
    </Dialog>
  );
}
function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const next =
    theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
  return (
    <IconButton
      size="sm"
      aria-label={"Theme " + theme + ", switch to " + next}
      title={"Theme · " + theme}
      onClick={() => setTheme(next)}
    >
      <Icon
        icon={theme === "light" ? Sun : theme === "dark" ? Moon : Monitor}
      />
    </IconButton>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const [dir, set] = useState<"ltr" | "rtl">("ltr");
  const path = usePathname(),
    index = pages.findIndex(([url]) => url === path);
  useEffect(() => {
    try {
      if (localStorage.getItem("kh-dir") === "rtl") set("rtl");
    } catch {
      /* Storage may be unavailable. Keep direction in memory. */
    }
  }, []);
  const headings =
    path === "/guide"
      ? ["Install", "Configuration", "Themes", "Direction", "Typography"]
      : path === "/foundations"
        ? ["Colors", "Typography", "Spacing", "Shape", "Motion"]
        : path.startsWith("/components/")
          ? ["Preview", "Installation", "Usage", "API", "Accessibility"]
          : [];
  function item(url: string, name: string) {
    return (
      <Link
        key={url}
        href={url}
        aria-current={path === url ? "page" : undefined}
      >
        {name}
      </Link>
    );
  }
  return (
    <ThemeProvider>
      <DirectionProvider dir={dir}>
        <LocaleProvider locale={dir === "rtl" ? "ar" : "en"}>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header className="mast">
            <nav aria-label="Main" className="line frame">
              <Link className="brand" href="/">
                <span className="logo">
                  <Icon icon={PenTool} size="md" />
                </span>
                Kharbasha
              </Link>
              <div className="wide links">
                {item("/guide", "Docs")}
                {item("/components/button", "Components")}
                {item("/foundations", "Foundations")}
                {item("/themes", "Themes")}
              </div>
              <div className="tools">
                <SearchBox />
                <Button
                  size="sm"
                  variant="secondary"
                  className="dir"
                  title="Switch writing direction"
                  onClick={() => {
                    const n = dir === "ltr" ? "rtl" : "ltr";
                    set(n);
                    try {
                      localStorage.setItem("kh-dir", n);
                    } catch {
                      /* Storage may be unavailable. Keep direction in memory. */
                    }
                  }}
                >
                  {dir === "ltr" ? "RTL" : "LTR"}
                </Button>
                <ThemeSwitch />
              </div>
            </nav>
          </header>
          {path === "/" ? (
            <main id="main">{children}</main>
          ) : (
            <div className="book frame">
              <Sidebar className="rail" key={path}>
                <Sidebar.Trigger className="flex items-center gap-2">
                  <Icon icon={Menu} />
                  Contents
                </Sidebar.Trigger>
                <Sidebar.Content>
                  <nav aria-label="Documentation">
                    {item("/guide", "Getting started")}
                    {item("/foundations", "Foundations")}
                    {item("/themes", "Themes")}
                    {Object.entries(groups).map(([group, list]) => (
                      <div key={group}>
                        <strong>{group}</strong>
                        {list.map((s) => item("/components/" + s, label(s)))}
                      </div>
                    ))}
                    {item("/blocks", "Blocks")}
                  </nav>
                </Sidebar.Content>
              </Sidebar>
              <main id="main" className="prose">
                {children}
                <nav aria-label="Adjacent pages" className="line turn">
                  {index > 0 ? (
                    <Link href={pages[index - 1][0]}>
                      <Icon icon={ArrowLeft} directional />
                      {pages[index - 1][1]}
                    </Link>
                  ) : (
                    <span />
                  )}
                  {pages[index + 1] && (
                    <Link href={pages[index + 1][0]}>
                      {pages[index + 1][1]}
                      <Icon icon={ArrowRight} directional />
                    </Link>
                  )}
                </nav>
              </main>
              {headings.length > 0 && (
                <aside>
                  <Card variant="note" size="sm">
                    <Typography variant="title" asChild>
                      <strong>On this page</strong>
                    </Typography>
                    {headings.map((h) => (
                      <a href={"#" + h.toLowerCase()} key={h}>
                        {h}
                      </a>
                    ))}
                  </Card>
                </aside>
              )}
            </div>
          )}
        </LocaleProvider>
      </DirectionProvider>
    </ThemeProvider>
  );
}
