// ./src/sanity/schemaTypes/post.ts
import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      type: "reference",
      to: { type: "author" },
    }),
    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    }),
    defineField({
      title: "Categories",
      name: "categories",
      type: "array",
      of: [{ type: "reference", to: { type: "category" } }],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "markdown",
      description:
        'GitHub-flavored Markdown. Supports YAML frontmatter (e.g. "toc: false"), callouts ("> [!NOTE]", "> [!TIP]", "> [!WARNING]") and ```mermaid diagrams.',
    }),
    defineField({
      name: "body",
      title: "Body (legacy)",
      type: "blockContent",
      readOnly: true,
      hidden: ({ document }) => !document?.body,
      deprecated: {
        reason:
          "Replaced by the Markdown field Content. Kept until the migration has been verified.",
      },
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      description:
        "SEO metadata for this blog post. If not set, default SEO settings from Site Settings will be used.",
    }),
  ],

  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage",
    },
    prepare(selection) {
      const { author } = selection;

      return { ...selection, subtitle: author && `von ${author}` };
    },
  },
});
