import CheckboxField from "./CheckboxField";
import FieldShell, { type FieldProps } from "./FieldShell";
import RadioField from "./RadioField";
import TextControl from "./TextControl";

export default function FormField({ field, id }: FieldProps) {
  if (field.type === "radio") return <RadioField field={field} id={id} />;
  if (field.type === "checkbox") return <CheckboxField field={field} id={id} />;

  return (
    <FieldShell
      id={id}
      label={field.label || field.name || ""}
      required={field.required}
      helpText={field.helpText}
    >
      <TextControl field={field} id={id} />
    </FieldShell>
  );
}
