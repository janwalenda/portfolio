// Shared by the Sanity schema, the form renderer and the Netlify Forms build
// script, so all three agree on field types and reserved names.

export const FORM_FIELD_TYPES = [
  { title: "Text (single line)", value: "text" },
  { title: "Email", value: "email" },
  { title: "Phone", value: "tel" },
  { title: "Text (multi-line)", value: "textarea" },
  { title: "Number", value: "number" },
  { title: "Date", value: "date" },
  { title: "Dropdown", value: "select" },
  { title: "Radio buttons", value: "radio" },
  { title: "Checkbox", value: "checkbox" },
  { title: "File upload", value: "file" },
] as const;

export type FormFieldType = (typeof FORM_FIELD_TYPES)[number]["value"];

// Field names the renderer adds itself; a CMS field must not reuse them.
export const RESERVED_FIELD_NAMES = ["form-name", "bot-field", "privacy"];

export const FIELD_NAME_PATTERN = /^[a-zA-Z][a-zA-Z0-9_-]*$/;

export const FORM_NAME_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

// Netlify Forms rejects submissions over 8 MB in total.
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

export type FormFieldDef = {
  _key: string;
  label?: string;
  name?: string;
  type?: FormFieldType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  autocomplete?: string;
  options?: string[];
  min?: number;
  max?: number;
  accept?: string;
};

export type FormDef = {
  title?: string;
  formName?: string;
  fields?: FormFieldDef[];
  submitLabel?: string;
  successMessage?: string;
  privacyConsent?: boolean;
};
