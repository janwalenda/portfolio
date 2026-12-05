import { renderMarkdown } from "@/lib/markdown";
import { markdownComponents } from "./markdown/markdownComponents";
import MarkdownToc from "./markdown/MarkdownToc";

const proseClassName =
  "prose prose-base md:prose-lg prose-primary max-w-none w-full prose-headings:font-dmSerifDisplay prose-p:text-base prose-li:text-base";

/**
 * Renders a Markdown field with a table of contents. Set `toc: false` in the
 * Markdown frontmatter to hide it for a single post.
 */
export default async function MarkdownProse({
  source,
  toc = true,
}: {
  source?: string | null;
  toc?: boolean;
}) {
  if (!source?.trim()) {
    return <article className={proseClassName} />;
  }

  const result = await renderMarkdown(source, markdownComponents);
  const showToc =
    toc && result.frontmatter.toc !== false && result.toc.length > 0;

  return (
    <article className={proseClassName}>
      {showToc && <MarkdownToc items={result.toc} />}
      {result.content}
    </article>
  );
}
