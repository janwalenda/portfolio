import { defineField, defineType } from "sanity";
import {
  FIELD_NAME_PATTERN,
  FORM_FIELD_TYPES,
  RESERVED_FIELD_NAMES,
} from "../../lib/formFields";

const hasOptions = (type?: string) => type === "select" || type === "radio";
const hasPlaceholder = (type?: string) =>
  ["text", "email", "tel", "textarea", "number"].includes(type ?? "");

export const formFieldType = defineType({
  name: "formField",
  title: "Form field",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      description: "Visible label shown above the field.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      type: "string",
      description:
        "Technical key the answer is stored under in Netlify, e.g. 'company'. Letters, digits, '-' and '_'; must start with a letter and be unique in this form.",
      validation: (rule) =>
        rule
          .required()
          .regex(FIELD_NAME_PATTERN, { name: "field name" })
          .custom((value) =>
            value && RESERVED_FIELD_NAMES.includes(value)
              ? `"${value}" is reserved, please pick another name.`
              : true,
          ),
    }),
    defineField({
      name: "type",
      type: "string",
      initialValue: "text",
      options: { list: [...FORM_FIELD_TYPES], layout: "dropdown" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "required",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "options",
      type: "array",
      of: [{ type: "string" }],
      description: "Choices for dropdowns and radio buttons.",
      hidden: ({ parent }) => !hasOptions(parent?.type),
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { type?: string } | undefined;

          if (!hasOptions(parent?.type)) return true;

          return value && value.length >= 2
            ? true
            : "Add at least two options.";
        }),
    }),
    defineField({
      name: "placeholder",
      type: "string",
      description:
        "Example text inside the empty field. Never a replacement for the label.",
      hidden: ({ parent }) => !hasPlaceholder(parent?.type),
    }),
    defineField({
      name: "helpText",
      title: "Help text",
      type: "string",
      description: "Short hint shown below the field.",
    }),
    defineField({
      name: "autocomplete",
      type: "string",
      description:
        "Lets browsers fill in known data (WCAG 1.3.5). Pick what the field asks for.",
      hidden: ({ parent }) =>
        !["text", "email", "tel"].includes(parent?.type ?? ""),
      options: {
        list: [
          { title: "Full name", value: "name" },
          { title: "First name", value: "given-name" },
          { title: "Last name", value: "family-name" },
          { title: "Email", value: "email" },
          { title: "Phone", value: "tel" },
          { title: "Company", value: "organization" },
          { title: "Street address", value: "street-address" },
          { title: "Postal code", value: "postal-code" },
          { title: "City", value: "address-level2" },
          { title: "Country", value: "country-name" },
          { title: "Website", value: "url" },
        ],
      },
    }),
    defineField({
      name: "min",
      type: "number",
      hidden: ({ parent }) => parent?.type !== "number",
    }),
    defineField({
      name: "max",
      type: "number",
      hidden: ({ parent }) => parent?.type !== "number",
    }),
    defineField({
      name: "accept",
      title: "Allowed file types",
      type: "string",
      description:
        "e.g. '.pdf,image/*'. Leave empty to allow any file. Uploads are limited to 8 MB in total.",
      hidden: ({ parent }) => parent?.type !== "file",
    }),
  ],
  preview: {
    select: { label: "label", type: "type", required: "required" },
    prepare: ({ label, type, required }) => ({
      title: label || "Untitled field",
      subtitle: `${type ?? "text"}${required ? " · required" : ""}`,
    }),
  },
});
