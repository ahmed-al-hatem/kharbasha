import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import {
  Table,
  TableRow,
  TableBody,
  TableHead,
  TableCell,
  TableHeader,
} from "@kharbasha/ui/components/table";
import {
  TabsRoot,
  TabsList,
  TabsContent,
  TabsTrigger,
} from "@kharbasha/ui/components/tabs";
import { Card } from "@kharbasha/ui/components/card";
import { Demo } from "../../demos";
import { Snippet, CopyCode } from "../../copy";
import { slugs, label } from "../../catalog";
import { read } from "../../read";
import Link from "next/link";
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: label((await params).slug) };
}
export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  const { source, table, note, deps, raw } = read(slug);
  return (
    <>
      <h1>{label(slug)}</h1>
      <TabsRoot defaultValue="preview" id="preview" variant="note">
        <div className="line">
          <TabsList aria-label="Example">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>
          <CopyCode value={source} />
        </div>
        <TabsContent value="preview">
          <Card className="stage">
            <Demo slug={slug} />
          </Card>
        </TabsContent>
        <TabsContent value="code">
          <Snippet value={source} />
        </TabsContent>
      </TabsRoot>
      <h2 id="installation">Installation</h2>
      <p>
        After <Link href="/guide#install">running init</Link>, install the
        example’s components.
      </p>
      <Snippet value={"npx kharbasha@latest add " + deps.join(" ")} />
      <p>
        For manual setup, copy the files in <code>registry/base.json</code> and{" "}
        <code>registry/{slug}.json</code> into the corresponding project
        folders. Follow registryDependencies recursively, install dependencies
        and import each stylesheet. The preview assumes an @ alias for your
        source directory.
      </p>
      <h2 id="usage">Usage</h2>
      <Snippet
        value={raw.match(/```[^\n]*\n([^]*?)```/)?.[1].trim() || source}
      />
      <h2 id="api">API</h2>
      <Markdown
        remarkPlugins={[gfm]}
        components={{
          table: ({ children }) => (
            <Table scrollLabel={label(slug) + " props"}>{children}</Table>
          ),
          tr: ({ children }) => <TableRow>{children}</TableRow>,
          td: ({ children }) => <TableCell>{children}</TableCell>,
          th: ({ children }) => <TableHead>{children}</TableHead>,
          thead: ({ children }) => <TableHeader>{children}</TableHeader>,
          tbody: ({ children }) => <TableBody>{children}</TableBody>,
        }}
      >
        {table}
      </Markdown>
      <h2 id="accessibility">Keyboard and accessibility</h2>
      <Markdown>{note}</Markdown>
    </>
  );
}
