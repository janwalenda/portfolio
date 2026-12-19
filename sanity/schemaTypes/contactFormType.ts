import { defineField, defineType } from "sanity";

export const contactFormType = defineType({
  name: "contactForm",
  title: "Contact Form",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      initialValue: "Schreib mir",
    }),
    defineField({
      name: "intro",
      title: "Intro text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "successMessage",
      title: "Success message",
      description: "Shown after the message was sent.",
      type: "string",
      initialValue:
        "Danke für deine Nachricht! Ich melde mich so bald wie möglich.",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Contact Form",
      subtitle: "Contact Form",
    }),
  },
});
