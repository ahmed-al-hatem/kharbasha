import { Kbd, KbdGroup } from "../packages/ui/src/components/kbd";
export default function KbdExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Kbd size="sm">Esc</Kbd>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
      </KbdGroup>
      <Kbd variant="flat" size="lg" lang="ar" dir="rtl">
        إدخال
      </Kbd>
    </div>
  );
}
