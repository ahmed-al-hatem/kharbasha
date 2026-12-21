import tokens from "@kharbasha/tokens/tokens.json";
import { Table } from "@kharbasha/ui/components/table";
import {
  TabsRoot,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@kharbasha/ui/components/tabs";
import { Typography } from "@kharbasha/ui/components/typography";
import { Card } from "@kharbasha/ui/components/card";

const modes = ["light", "dark"] as const;
const roles = Object.keys(tokens.light).filter(
  (key) => key + "-foreground" in tokens.light,
);
const palette = Object.keys(tokens.light).filter(
  (key) => !roles.includes(key) && !key.endsWith("-foreground"),
);

function channels(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((value) => {
    const v = value / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(bg: string, fg: string, paper: string) {
  const alpha = Number.parseInt(bg.slice(7) || "ff", 16) / 255;
  const under = channels(paper);
  const fill = channels(bg).map((value, i) =>
    Math.round(value * alpha + under[i] * (1 - alpha)),
  );
  const a = luminance(fill),
    b = luminance(channels(fg));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function Swatch({
  name,
  mode,
}: {
  name: string;
  mode: (typeof modes)[number];
}) {
  const theme: Record<string, string> = tokens[mode];
  const bg = theme[name],
    fg = theme[name + "-foreground"] ?? theme.ink;
  const ratio = contrast(bg, fg, theme.paper);
  return (
    <div className="flex flex-wrap items-center gap-2" dir="ltr">
      <span
        aria-hidden="true"
        className="rounded-mini"
        style={{ backgroundColor: theme.paper }}
      >
        <span
          className="grid size-11 place-items-center rounded-mini font-hand text-2xl font-bold"
          style={{ backgroundColor: bg, color: fg }}
        >
          {ratio >= 4.5 ? "Aa" : null}
        </span>
      </span>
      <div className="grid gap-1">
        <span className="font-mono text-chip">
          {bg} / {fg}
        </span>
        <span className="text-sm">
          {ratio.toFixed(2)}∶1 · {ratio >= 4.5 ? "AA" : "Below AA"}
        </span>
      </div>
    </div>
  );
}
export function ColorSamples() {
  return (
    <TabsRoot defaultValue="pairs" className="min-w-0">
      <TabsList aria-label="Color groups">
        <TabsTrigger value="pairs">Semantic pairs</TabsTrigger>
        <TabsTrigger value="palette">Palette</TabsTrigger>
      </TabsList>
      {(
        [
          ["pairs", roles],
          ["palette", palette],
        ] as const
      ).map(([key, names]) => (
        <TabsContent key={key} value={key} className="min-w-0">
          <Table
            size="sm"
            scrollLabel={
              key === "pairs" ? "Semantic color pairs" : "Palette swatches"
            }
          >
            <Table.Caption>
              {key === "pairs"
                ? "Surface / matching foreground"
                : "Raw color / ink"}
            </Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.Head>Token</Table.Head>
                <Table.Head>Light</Table.Head>
                <Table.Head>Dark</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {names.map((name) => (
                <Table.Row key={name}>
                  <Table.Head scope="row">
                    <bdi dir="ltr" className="font-mono text-chip">
                      --{name}
                    </bdi>
                  </Table.Head>
                  {modes.map((mode) => (
                    <Table.Cell key={mode}>
                      <Swatch name={name} mode={mode} />
                    </Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </TabsContent>
      ))}
    </TabsRoot>
  );
}

export function TypeSamples() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Card lang="en" dir="ltr">
        <Typography variant="chapter" asChild>
          <span>Ink</span>
        </Typography>
        <Typography>A small note on paper.</Typography>
        <Typography variant="code" className="self-start">
          font-text
        </Typography>
      </Card>
      <Card variant="note" lang="ar" dir="rtl">
        <Typography variant="chapter" asChild>
          <span>حِبْر</span>
        </Typography>
        <Typography>مُلاحظة صغيرة على الورق.</Typography>
        <Typography variant="code" className="self-start" dir="ltr">
          font-text-ar
        </Typography>
      </Card>
    </div>
  );
}

const groups = {
  type: { label: "Type scale", match: /^(font-|text-|leading-|tracking-)/ },
  space: {
    label: "Spacing and optical adjustments",
    match: /^(spacing$|space-|optical-|touch-|icon-|grid-)/,
  },
  shape: {
    label: "Corners, strokes and shadows",
    match: /^(radius-|stroke|shadow-|focus-)/,
  },
  motion: {
    label: "Timing and movement",
    match: /^(ease-|duration-|tilt-|lift-|shift-|reveal-)/,
  },
};

function Sample({ name }: { name: string }) {
  const token = "var(--" + name + ")";
  if (name.startsWith("radius-") || name.startsWith("shadow-"))
    return (
      <span
        className="block size-9 rounded-md bg-primary"
        style={
          name.startsWith("radius-")
            ? { borderRadius: token }
            : { boxShadow: token }
        }
      />
    );
  if (name.startsWith("text-"))
    return (
      <span className="font-hand font-bold" style={{ fontSize: token }}>
        Aa
      </span>
    );
  if (/^(space-|optical-|grid-|touch-|icon-|stroke|spacing)/.test(name))
    return (
      <span
        className="block h-3 rounded-sm bg-link"
        style={{ inlineSize: token }}
      />
    );
  return null;
}
export function Scale({ group }: { group: keyof typeof groups }) {
  const { label, match } = groups[group];
  const items = Object.entries(tokens.scale).filter(
    ([name]) => match.test(name) && !name.endsWith("--line-height"),
  );
  const scale: Record<string, string> = tokens.scale;
  return (
    <Table size="sm" scrollLabel={label}>
      <Table.Caption>{label}</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Token</Table.Head>
          {group !== "motion" && <Table.Head>Sample</Table.Head>}
          <Table.Head>
            {group === "type" ? "Value / line height" : "Value"}
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {items.map(([name, value]) => (
          <Table.Row key={name}>
            <Table.Head scope="row">
              <bdi dir="ltr" className="font-mono text-chip">
                --{name}
              </bdi>
            </Table.Head>
            {group !== "motion" && (
              <Table.Cell>
                <Sample name={name} />
              </Table.Cell>
            )}
            <Table.Cell>
              <bdi dir="ltr" className="font-mono text-chip wrap-anywhere">
                {value}
                {scale[name + "--line-height"] &&
                  " / " + scale[name + "--line-height"]}
              </bdi>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
