import { ClipboardListIcon } from "lucide-react";
import { defineField, defineType } from "sanity";
import { FORM_NAME_PATTERN } from "../../lib/formFields";

export const formType = defineType({
  name: "form",
  title: "Form",
  type: "document",
  icon: ClipboardListIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Internal name, e.g. 'Contact'.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "formName",
      title: "Form name in Netlify",
      type: "slug",
      description:
        "Submissions are listed under this name in Netlify. Changing it later starts a new, empty form there.",
      options: { source: "title" },
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value?.current || FORM_NAME_PATTERN.test(value.current)
              ? true
              : "Use lowercase letters, digits and '-' only.",
          ),
    }),
    defineField({
      name: "fields",
      type: "array",
      of: [{ type: "formField" }],
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .custom((fields) => {
            const names = (fields ?? []).map(
              (field) => (field as { name?: string }).name,
            );
            const duplicate = names.find(
              (name, index) => name && names.indexOf(name) !== index,
            );

            return duplicate
              ? `The field name "${duplicate}" is used more than once.`
              : true;
          }),
    }),
    defineField({
      name: "submitLabel",
      title: "Submit button label",
      type: "string",
      initialValue: "Absenden",
    }),
    defineField({
      name: "successMessage",
      type: "string",
      description: "Shown after a successful submission.",
      initialValue:
        "Danke für deine Nachricht! Ich melde mich so bald wie möglich.",
    }),
    defineField({
      name: "privacyConsent",
      title: "Ask for privacy consent",
      type: "boolean",
      description:
        "Adds a required checkbox linking to /datenschutz. Keep it on for forms that collect personal data.",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "title", slug: "formName.current" },
    prepare: ({ title, slug }) => ({ title, subtitle: slug }),
  },
});
