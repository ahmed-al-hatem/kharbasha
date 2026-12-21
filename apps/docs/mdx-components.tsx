import type { MDXComponents } from "mdx/types";
import { Typography } from "@kharbasha/ui/components/typography";
export function useMDXComponents(): MDXComponents {
  return {
    p: ({ children }) => <Typography>{children}</Typography>,
    h2: ({ children }) => (
      <Typography variant="title" asChild>
        <h2 id={String(children).toLowerCase().replaceAll(" ", "-")}>
          {children}
        </h2>
      </Typography>
    ),
  };
}
