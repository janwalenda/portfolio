import GithubSlugger from "github-slugger";
import type { Element, Root as HastRoot } from "hast";
import type { Blockquote, Code, Heading, Paragraph, Root, Text } from "mdast";
import { toString } from "mdast-util-to-string";
import { visit } from "unist-util-visit";

export type CalloutTone = "info" | "tip" | "warning";

export type TocItem = {
  id: string;
  text: string;
  depth: number;
};

/**
 * Maps GitHub alert and Obsidian callout keywords to the tones the
 * `Callout` component supports.
 */
const calloutTones: Record<string, CalloutTone> = {
  note: "info",
  info: "info",
  important: "info",
  abstract: "info",
  summary: "info",
  question: "info",
  example: "info",
  quote: "info",
  tip: "tip",
  hint: "tip",
  success: "tip",
  check: "tip",
  done: "tip",
  warning: "warning",
  caution: "warning",
  attention: "warning",
  danger: "warning",
  error: "warning",
  bug: "warning",
  failure: "warning",
};

const calloutMarker = /^\[!([a-z]+)\][+-]?[ \t]*([^\n]*)\n?/i;

/**
 * Turns `> [!NOTE]` / `> [!TIP] Custom title` blockquotes into `callout`
 * elements with `tone` and `title` properties.
 */
export function remarkCallouts() {
  return (tree: Root) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const paragraph = node.children[0];

      if (paragraph?.type !== "paragraph") return;

      const text = paragraph.children[0];

      if (text?.type !== "text") return;

      const match = calloutMarker.exec(text.value);

      if (!match) return;

      const tone = calloutTones[match[1].toLowerCase()];

      if (!tone) return;

      text.value = text.value.slice(match[0].length);
      removeEmptyLeadingText(paragraph);

      if (paragraph.children.length === 0) {
        node.children.shift();
      }

      node.data = {
        ...node.data,
        hName: "callout",
        hProperties: {
          tone,
          ...(match[2].trim() && { title: match[2].trim() }),
        },
      };
    });
  };
}

function removeEmptyLeadingText(paragraph: Paragraph) {
  const first = paragraph.children[0] as Text | undefined;

  if (first?.type === "text" && first.value.trim() === "") {
    paragraph.children.shift();

    // A soft line break after the marker leaves a leading break behind.
    if (paragraph.children[0]?.type === "break") {
      paragraph.children.shift();
    }
  }
}

/**
 * Turns ```mermaid code blocks into `mermaid-diagram` elements that carry the
 * diagram source, so they skip syntax highlighting and render client-side.
 */
export function remarkMermaid() {
  return (tree: Root) => {
    visit(tree, "code", (node: Code) => {
      if (node.lang?.toLowerCase() !== "mermaid") return;

      node.data = {
        ...node.data,
        hName: "mermaid-diagram",
        hProperties: { chart: node.value },
      };
    });
  };
}

/**
 * remark-rehype applies `hName` to the inner `<code>` of a code block, so a
 * Mermaid diagram ends up as `<pre><mermaid-diagram>`. Replace that `<pre>`
 * with the diagram so it is not rendered as a code block.
 */
export function rehypeUnwrapMermaid() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element, index, parent) => {
      const [child] = node.children;

      if (
        node.tagName === "pre" &&
        node.children.length === 1 &&
        child.type === "element" &&
        child.tagName === "mermaid-diagram" &&
        parent &&
        index !== undefined
      ) {
        parent.children[index] = child;
      }
    });
  };
}

/**
 * Gives every heading a GitHub-style slug id and collects them into `toc`.
 */
export function remarkHeadingIds({ toc }: { toc: TocItem[] }) {
  return (tree: Root) => {
    const slugger = new GithubSlugger();

    visit(tree, "heading", (node: Heading) => {
      const text = toString(node);
      const id = slugger.slug(text);

      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, id },
      };
      toc.push({ id, text, depth: node.depth });
    });
  };
}
