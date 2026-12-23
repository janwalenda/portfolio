import { describedBy, RequiredMark, type FieldProps } from "./FieldShell";

export default function RadioField({ field, id }: FieldProps) {
  return (
    <fieldset
      className="flex flex-col gap-2"
      aria-describedby={describedBy(field, id)}
    >
      <legend className="mb-1 font-medium">
        {field.label || field.name}
        {field.required && <RequiredMark />}
      </legend>
      {(field.options ?? []).map((option, index) => (
        <label key={option} className="flex items-center gap-3">
          <input
            type="radio"
            name={field.name}
            value={option}
            required={field.required}
            id={index === 0 ? id : undefined}
            className="radio"
          />
          {option}
        </label>
      ))}
      {field.helpText && (
        <p id={`${id}-help`} className="text-sm text-base-content/70">
          {field.helpText}
        </p>
      )}
    </fieldset>
  );
}
