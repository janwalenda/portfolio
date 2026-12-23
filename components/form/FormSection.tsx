import { useId } from "react";
import { type FormDef } from "@/lib/formFields";
import { H2 } from "../ui/heading";
import DynamicForm from "./DynamicForm";

export default function FormSection({
  title,
  intro,
  form,
}: {
  title?: string;
  intro?: string;
  form?: FormDef | null;
}) {
  const headingId = useId();

  if (!form?.formName || !form.fields?.length) return null;

  return (
    <section
      className="w-full px-6 py-12"
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : form.title || "Formular"}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        {title && <H2 id={headingId}>{title}</H2>}
        {intro && <p className="text-base-content/80">{intro}</p>}
        <DynamicForm form={form} />
      </div>
    </section>
  );
}
