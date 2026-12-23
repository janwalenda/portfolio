import { describedBy, type FieldProps } from "./FieldShell";

// Single control for every field type that sits under a plain label.
export default function TextControl({ field, id }: FieldProps) {
  const common = {
    id,
    name: field.name,
    required: field.required,
    "aria-describedby": describedBy(field, id),
  };

  switch (field.type) {
    case "textarea":
      return (
        <textarea
          {...common}
          rows={6}
          maxLength={5000}
          placeholder={field.placeholder}
          className="textarea w-full"
        />
      );

    case "select":
      return (
        <select {...common} defaultValue="" className="select w-full">
          <option value="" disabled={field.required}>
            Bitte wählen
          </option>
          {(field.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );

    case "file":
      return (
        <input
          {...common}
          type="file"
          accept={field.accept || undefined}
          className="file-input w-full"
        />
      );

    default:
      return (
        <input
          {...common}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          autoComplete={field.autocomplete || undefined}
          min={field.type === "number" ? field.min : undefined}
          max={field.type === "number" ? field.max : undefined}
          maxLength={
            field.type === "number" || field.type === "date" ? undefined : 500
          }
          className="input w-full"
        />
      );
  }
}
