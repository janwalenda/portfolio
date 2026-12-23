import { defineField, defineType } from "sanity";

export const formSectionType = defineType({
  name: "formSection",
  title: "Form",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "intro",
      title: "Intro text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "form",
      type: "reference",
      to: [{ type: "form" }],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", formTitle: "form.title" },
    prepare: ({ title, formTitle }) => ({
      title: title || formTitle || "Form",
      subtitle: formTitle ? `Form: ${formTitle}` : "Form",
    }),
  },
});
