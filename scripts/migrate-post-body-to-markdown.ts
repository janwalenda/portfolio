/**
 * Converts the legacy Portable Text `body` of every post (published and
 * drafts) into the Markdown `content` field. The `body` field is left
 * untouched, so the migration can be checked before the old field is removed.
 * Posts that already have `content` are skipped.
 *
 * Dry run (prints the Markdown, writes nothing):
 *   node --env-file=.env.local scripts/migrate-post-body-to-markdown.ts
 * Write the changes:
 *   node --env-file=.env.local scripts/migrate-post-body-to-markdown.ts --apply
 * Check that existing `content` matches the conversion of `body` (read-only):
 *   node --env-file=.env.local scripts/migrate-post-body-to-markdown.ts --verify
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and a
 * SANITY_API_TOKEN (read access for dry run and --verify, write for --apply).
 */
import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { portableTextToMarkdown } from "@portabletext/markdown";

const apply = process.argv.includes("--apply");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-12-02",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const imageBuilder = createImageUrlBuilder(client);

const calloutKeywords: Record<string, string> = {
  info: "NOTE",
  tip: "TIP",
  warning: "WARNING",
};

function quote(text: string) {
  return text
    .split("\n")
    .map((line) => (line ? `> ${line}` : ">"))
    .join("\n");
}

function toMarkdown(body: unknown[]) {
  return portableTextToMarkdown(body as never, {
    types: {
      callout: ({ value }: { value: Record<string, string | undefined> }) => {
        const keyword = calloutKeywords[value.tone ?? "info"] ?? "NOTE";
        const title = value.title ? ` ${value.title}` : "";

        return quote(`[!${keyword}]${title}\n${value.body ?? ""}`);
      },
      image: ({ value }: { value: Record<string, unknown> }) => {
        const src = imageBuilder.image(value as never).url();
        const alt = String(value.alt ?? "");
        const caption = value.caption ? ` "${String(value.caption)}"` : "";

        return `![${alt}](${src}${caption})`;
      },
    },
  });
}

if (process.argv.includes("--verify")) {
  const migrated = await client.fetch<
    { _id: string; body: unknown[]; content: string }[]
  >(
    `*[_type == "post" && defined(body) && defined(content)]{_id, body, content}`,
  );

  let mismatches = 0;

  for (const post of migrated) {
    const matches = toMarkdown(post.body) === post.content;

    if (!matches) mismatches++;
    console.warn(`${matches ? "✔ match" : "✘ MISMATCH"}  ${post._id}`);
  }

  console.warn(`${migrated.length} checked, ${mismatches} mismatch(es).`);
  process.exit(mismatches === 0 ? 0 : 1);
}

const posts = await client.fetch<
  { _id: string; title?: string; body: unknown[] }[]
>(`*[_type == "post" && defined(body) && !defined(content)]{_id, title, body}`);

console.warn(`${posts.length} post(s) to migrate${apply ? "" : " (dry run)"}.`);

for (const post of posts) {
  const content = toMarkdown(post.body);

  console.warn(`\n=== ${post._id} — ${post.title ?? "(untitled)"}\n`);
  console.warn(content);

  if (apply) {
    await client.patch(post._id).setIfMissing({ content }).commit();
    console.warn(`\n✔ wrote content to ${post._id}`);
  }
}
