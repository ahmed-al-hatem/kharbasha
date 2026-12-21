"use client";
import { useState } from "react";
import {
  Button,
  Card,
  Badge,
  Icon,
  Input,
  Typography,
  Avatar,
  Progress,
  Separator,
} from "@kharbasha/ui";
import {
  ArrowRight,
  Check,
  Languages,
  SunMoon,
  Keyboard,
  CodeXml,
  Plus,
  Undo2,
} from "lucide-react";
import Link from "next/link";
import { Snippet } from "./copy";
import { slugs } from "./catalog";
const features = [
  [
    Languages,
    "Two directions",
    "Mirror the layout with one switch. Arabic and Latin type are built in.",
    "/guide#direction",
  ],
  [
    Keyboard,
    "Keyboard first",
    "Try the tabs, dialogs and menus without reaching for a mouse.",
    "/components/tabs",
  ],
  [
    SunMoon,
    "Light and dark",
    "Compare every ink and paper pairing, down to its contrast ratio.",
    "/foundations",
  ],
  [
    CodeXml,
    "Yours to edit",
    "Copy the source into your project and change any detail.",
    "/guide",
  ],
] as const;
export default function Home() {
  const [draft, set] = useState(""),
    [saved, save] = useState("");
  return (
    <div className="frame">
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">
            <span className="dash" />
            React 19 · Tailwind CSS v4
          </div>
          <Typography variant="hero">
            Hand-drawn
            <br />
            <span className="mark">components</span>
            <br />
            for the web<span className="dot">.</span>
          </Typography>
          <Typography variant="lead">
            A collection of {slugs.length} accessible React components with paper edges, ink
            shadows and code you own.
          </Typography>
          <div className="actions">
            <Button asChild size="lg">
              <Link href="/guide">
                Get started <Icon icon={ArrowRight} directional />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/components/button">Browse components</Link>
            </Button>
          </div>
          <Snippet value="npx kharbasha init" />
          <p className="fine">
            Private preview ·{" "}
            <Link href="/guide#install">Install the local CLI first</Link>
          </p>
        </div>
        <div className="desk">
          <div className="aside-note">
            <bdi>Try it out!</bdi>
            <svg viewBox="0 0 90 50" aria-hidden="true">
              <path d="M5 6 Q45 2 75 40 L55 34 M75 40 74 21" />
            </svg>
          </div>
          <Card className="demo" size="lg">
            <div className="line">
              <Badge variant="info">Design sprint</Badge>
              <div className="people">
                {["A", "M", "J"].map((v, i) => (
                  <Avatar
                    key={v}
                    size="sm"
                    variant={i === 0 ? "accent" : i === 1 ? "info" : "default"}
                  >
                    <Avatar.Fallback>{v}</Avatar.Fallback>
                  </Avatar>
                ))}
              </div>
            </div>
            <Typography variant="chapter">Project notes</Typography>
            <div className="line">
              <span>Tasks complete</span>
              <strong dir="ltr">{saved ? 3 : 2} / 4</strong>
            </div>
            <Progress
              aria-label="Tasks complete"
              value={saved ? 75 : 50}
              variant="task"
              size="lg"
            />
            <div className="task">
              <Icon icon={Check} />
              Sketch the layout
            </div>
            <div className="task">
              <Icon icon={Check} />
              Pick a typeface
            </div>
            <Separator />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                save(draft.trim() || "Build a prototype");
              }}
            >
              {saved ? (
                <div className="line">
                  <span className="task">
                    <Icon icon={Check} />
                    <bdi>{saved}</bdi>
                  </span>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(event) => {
                      event.preventDefault();
                      save("");
                    }}
                  >
                    <Icon icon={Undo2} directional />
                    Undo
                  </Button>
                </div>
              ) : (
                <div className="line">
                  <Input
                    aria-label="Next task"
                    value={draft}
                    onValueChange={set}
                    maxLength={45}
                    placeholder="Build a prototype"
                  />
                  <Button key="add-task" type="submit">
                    <Icon icon={Plus} />
                    Add
                  </Button>
                </div>
              )}
            </form>
          </Card>
          <div className="sticker" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <path d="M57 5Q106 4 114 56Q116 106 64 115Q9 115 5 65Q3 10 57 5Z" />
              <path d="M40 36l-1 13m36-14-1 13M28 67Q57 112 89 65" />
            </svg>
          </div>
          <div className="sketch-label">
            Built with the kit <span>↗</span>
          </div>
        </div>
      </section>
      <section className="features" aria-label="Highlights">
        {features.map(([Glyph, title, desc, href]) => (
          <Card key={title} asChild>
            <Link href={href}>
              <Icon icon={Glyph} size="md" />
              <Typography variant="title" asChild>
                <h2>{title}</h2>
              </Typography>
              <p>{desc}</p>
            </Link>
          </Card>
        ))}
      </section>
    </div>
  );
}
