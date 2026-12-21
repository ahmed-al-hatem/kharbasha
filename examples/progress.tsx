import { Progress } from "../packages/ui/src/components/progress";
export default function ProgressExample() {
  return (
    <div className="grid gap-4">
      Reading · 32%
      <Progress aria-label="Reading" value={32} />
      Files · 3 of 4
      <Progress variant="task" size="md" aria-label="Files" value={3} max={4} />
      Saved · 100%
      <Progress variant="task" size="lg" aria-label="Saved" value={100} />
      Connecting…
      <Progress size="md" aria-label="Connecting" value={null} />
    </div>
  );
}
