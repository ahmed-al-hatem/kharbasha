import { Typography } from "../packages/ui/src/components/typography";
export default function TypographyExample() {
  return (
    <div className="grid gap-3">
      <Typography variant="hero" asChild>
        <p>Sketchbook</p>
      </Typography>
      <Typography variant="chapter" asChild>
        <p dir="rtl" lang="ar">
          حِكايةُ دَفترٍ
        </p>
      </Typography>
      <Typography variant="title" asChild>
        <p>First draft</p>
      </Typography>
      <Typography variant="lead">Start with a blank page.</Typography>
      <Typography size="lg">
        Write a <Typography variant="marker">short note</Typography>.
      </Typography>
      <Typography size="md">
        Save it as{" "}
        <Typography variant="code" dir="ltr">
          notes.md
        </Typography>
        .
      </Typography>
      <Typography size="sm">Last edited today</Typography>
      <Typography variant="caption">Notebook 04</Typography>
    </div>
  );
}
