import "server-only";

import rehypeShiki from "@shikijs/rehype";
import type { Element, ElementContent, Root as HastRoot } from "hast";
import { type Components, toJsxRuntime } from "hast-util-to-jsx-runtime";
import type { Root as MdastRoot } from "mdast";
import type { ReactNode } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import rehypeStringify from "rehype-stringify";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { parse as parseYaml } from "yaml";
import {
  rehypeUnwrapMermaid,
  remarkCallouts,
  remarkHeadingIds,
  remarkMermaid,
  type TocItem,
} from "./remarkPlugins";

export type { CalloutTone, TocItem } from "./remarkPlugins";

/**
 * Optional YAML frontmatter at the top of a Markdown field. Title, slug and
 * SEO stay regular Sanity fields; frontmatter is for per-post extras.
 */
export type MarkdownFrontmatter = {
  /** Set to `false` to hide the table of contents. */
  toc?: boolean;
  [key: string]: unknown;
};

type ParsedMarkdown = {
  hast: HastRoot;
  frontmatter: MarkdownFrontmatter;
  toc: TocItem[];
};

function readFrontmatter(tree: MdastRoot): MarkdownFrontmatter {
  const node = tree.children.find((child) => child.type === "yaml");

  if (!node || node.type !== "yaml") return {};

  try {
    const data: unknown = parseYaml(node.value);

    return data && typeof data === "object" && !Array.isArray(data)
      ? (data as MarkdownFrontmatter)
      : {};
  } catch {
    return {};
  }
}

async function parseMarkdown(
  source: string,
  { highlight }: { highlight: boolean },
): Promise<ParsedMarkdown> {
  const toc: TocItem[] = [];
  let frontmatter: MarkdownFrontmatter = {};

  const processor = unified()
    .use(remarkParse)
    .use(remarkFrontmatter, ["yaml"])
    .use(remarkGfm)
    .use(() => (tree: MdastRoot) => {
      frontmatter = readFrontmatter(tree);
    })
    .use(remarkCallouts)
    .use(remarkMermaid)
    .use(remarkHeadingIds, { toc })
    .use(remarkRehype)
    .use(rehypeUnwrapMermaid);

  if (highlight) {
    processor.use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
      defaultLanguage: "text",
      fallbackLanguage: "text",
      lazy: true,
    });
  }

  const hast = (await processor.run(processor.parse(source))) as HastRoot;

  return { hast, frontmatter, toc };
}

/**
 * Renders Markdown to React elements, mapping custom elements (`callout`,
 * `mermaid-diagram`) and standard tags to the given components.
 */
export async function renderMarkdown(
  source: string,
  components: Record<string, unknown>,
): Promise<{
  content: ReactNode;
  frontmatter: MarkdownFrontmatter;
  toc: TocItem[];
}> {
  const { hast, frontmatter, toc } = await parseMarkdown(source, {
    highlight: true,
  });

  const content = toJsxRuntime(hast, {
    Fragment,
    jsx,
    jsxs,
    components: components as Partial<Components>,
  });

  return { content, frontmatter, toc };
}

/**
 * Renders Markdown to plain HTML for feeds: callouts become `<aside>` and
 * Mermaid diagrams fall back to their source as a code block.
 */
export async function renderMarkdownToHtml(source: string): Promise<string> {
  const { hast } = await parseMarkdown(source, { highlight: false });

  visit(hast, "element", (node: Element) => {
    if (node.tagName === "callout") {
      const title = node.properties.title;

      node.tagName = "aside";
      node.properties = {};

      if (typeof title === "string" && title) {
        node.children.unshift({
          type: "element",
          tagName: "p",
          properties: {},
          children: [
            {
              type: "element",
              tagName: "strong",
              properties: {},
              children: [{ type: "text", value: title }],
            },
          ],
        });
      }
    }

    if (node.tagName === "mermaid-diagram") {
      const chart = String(node.properties.chart ?? "");
      const code: ElementContent = {
        type: "element",
        tagName: "code",
        properties: { className: ["language-mermaid"] },
        children: [{ type: "text", value: chart }],
      };

      node.tagName = "pre";
      node.properties = {};
      node.children = [code];
    }
  });

  return unified().use(rehypeStringify).stringify(hast);
}
