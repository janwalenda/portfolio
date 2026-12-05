import { type TocItem } from "@/lib/markdown";

/** Table of contents built from the headings of a Markdown field. */
export default function MarkdownToc({ items }: { items: TocItem[] }) {
  return (
    <ul className="not-prose mb-8 list-none space-y-1 border-b border-base-content/20 pb-6 text-base">
      {items.map((item) => (
        <li
          key={item.id}
          style={{ paddingLeft: `${(item.depth - 1) * 0.5}rem` }}
        >
          <a
            href={`#${item.id}`}
            className="link link-primary text-sm md:text-base"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
