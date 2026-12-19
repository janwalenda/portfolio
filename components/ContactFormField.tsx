import { type ReactNode } from "react";

export function RequiredMark() {
  return <span aria-hidden="true"> *</span>;
}

export default function ContactFormField({
  id,
  label,
  required = false,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium">
        {label}
        {required && <RequiredMark />}
      </label>
      {children}
    </div>
  );
}
