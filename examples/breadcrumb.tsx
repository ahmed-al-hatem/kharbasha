import { Breadcrumb } from "../packages/ui/src/components/breadcrumb";
export default function BreadcrumbExample() {
  return (
    <>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Breadcrumb
          key={size}
          size={size}
          variant={size === "md" ? "note" : "paper"}
          aria-label={`Trail ${size}`}
        >
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
              <Breadcrumb.Separator />
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Page>Sketches</Breadcrumb.Page>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb>
      ))}
    </>
  );
}
