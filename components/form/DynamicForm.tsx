"use client";

import { useId } from "react";
import { type FormDef } from "@/lib/formFields";
import { Button } from "../ui/button";
import FormField from "./FormField";
import FormStatusMessage from "./FormStatusMessage";
import PrivacyConsent from "./PrivacyConsent";
import { useNetlifyFormSubmit } from "./useNetlifyFormSubmit";

export default function DynamicForm({ form }: { form: FormDef }) {
  const { status, handleSubmit } = useNetlifyFormSubmit();
  const idPrefix = useId();
  const sending = status === "sending";
  const fields = (form.fields ?? []).filter((field) => field.name);
  const hasRequired = form.privacyConsent || fields.some((f) => f.required);

  return (
    <form
      name={form.formName}
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="form-name" value={form.formName} />

      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Nicht ausfüllen
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {hasRequired && (
        <p className="text-sm text-base-content/70">
          Pflichtfelder sind mit einem Sternchen (*) markiert.
        </p>
      )}

      {fields.map((field) => (
        <FormField
          key={field._key}
          field={field}
          id={`${idPrefix}-${field.name}`}
        />
      ))}

      {form.privacyConsent && <PrivacyConsent id={`${idPrefix}-privacy`} />}

      <Button
        type="submit"
        variant="primary"
        className="self-start"
        disabled={sending}
      >
        {sending && (
          <span className="loading loading-spinner" aria-hidden="true" />
        )}
        {sending ? "Wird gesendet …" : form.submitLabel || "Absenden"}
      </Button>

      <FormStatusMessage status={status} successMessage={form.successMessage} />
    </form>
  );
}
