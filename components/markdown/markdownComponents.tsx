import Link from "next/link";
import { type ComponentProps, type ReactNode } from "react";
import { type CalloutTone } from "@/lib/markdown";
import Callout from "../Callout";
import CodeBlock from "../CodeBlock";
import MarkdownImage from "./MarkdownImage";
import { markdownHeadings } from "./markdownHeadings";
import MermaidDiagram from "./MermaidDiagram";

/** Maps rendered Markdown elements to the site's components. */
export const markdownComponents = {
  ...markdownHeadings,
  a: ({ href, children, ...props }: ComponentProps<"a">) =>
    href?.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} {...props}>
        {children}
      </a>
    ),
  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="border-l-4 border-primary pl-4 italic text-base-content/80">
      {children}
    </blockquote>
  ),
  pre: ({ children, className, style }: ComponentProps<"pre">) => (
    <CodeBlock className={className} style={style}>
      {children}
    </CodeBlock>
  ),
  img: ({ src, alt, title }: ComponentProps<"img">) => (
    <MarkdownImage
      src={typeof src === "string" ? src : undefined}
      alt={alt}
      title={title}
    />
  ),
  table: ({ children }: { children?: ReactNode }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  callout: ({
    tone,
    title,
    children,
  }: {
    tone?: CalloutTone;
    title?: string;
    children?: ReactNode;
  }) => <Callout value={{ tone, title }}>{children}</Callout>,
  "mermaid-diagram": ({ chart }: { chart?: string }) => (
    <MermaidDiagram chart={chart ?? ""} />
  ),
};
