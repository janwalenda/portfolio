import { type ReactNode } from "react";
import { H2, H3, H4, H5, H6 } from "../ui/heading";

type HeadingProps = { id?: string; children?: ReactNode };

/**
 * Markdown heading components. The page title is the only h1, so a Markdown
 * h1 renders as h2.
 */
export const markdownHeadings = {
  h1: ({ id, children }: HeadingProps) => (
    <H2 id={id} className="text-2xl md:text-3xl">
      {children}
    </H2>
  ),
  h2: ({ id, children }: HeadingProps) => (
    <H2 id={id} className="text-2xl md:text-3xl">
      {children}
    </H2>
  ),
  h3: ({ id, children }: HeadingProps) => (
    <H3 id={id} className="text-xl md:text-2xl">
      {children}
    </H3>
  ),
  h4: ({ id, children }: HeadingProps) => (
    <H4 id={id} className="text-lg md:text-xl">
      {children}
    </H4>
  ),
  h5: ({ id, children }: HeadingProps) => (
    <H5 id={id} className="text-base md:text-lg">
      {children}
    </H5>
  ),
  h6: ({ id, children }: HeadingProps) => (
    <H6 id={id} className="text-base">
      {children}
    </H6>
  ),
};
