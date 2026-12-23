import { type ReactNode } from "react";
import { type FormFieldDef } from "@/lib/formFields";

export type FieldProps = { field: FormFieldDef; id: string };

export function describedBy(field: FormFieldDef, id: string) {
  return field.helpText ? `${id}-help` : undefined;
}

export function RequiredMark() {
  return <span aria-hidden="true"> *</span>;
}

// Label above the control and an optional hint below it.
export default function FieldShell({
  id,
  label,
  required,
  helpText,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  helpText?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium">
        {label}
        {required && <RequiredMark />}
      </label>
      {children}
      {helpText && (
        <p id={`${id}-help`} className="text-sm text-base-content/70">
          {helpText}
        </p>
      )}
    </div>
  );
}
