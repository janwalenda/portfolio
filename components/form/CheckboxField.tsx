import { describedBy, RequiredMark, type FieldProps } from "./FieldShell";

export default function CheckboxField({ field, id }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          name={field.name}
          value="yes"
          required={field.required}
          aria-describedby={describedBy(field, id)}
          className="checkbox mt-0.5"
        />
        <label htmlFor={id}>
          {field.label || field.name}
          {field.required && <RequiredMark />}
        </label>
      </div>
      {field.helpText && (
        <p id={`${id}-help`} className="text-sm text-base-content/70">
          {field.helpText}
        </p>
      )}
    </div>
  );
}
