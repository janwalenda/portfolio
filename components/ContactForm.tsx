"use client";

import { useId } from "react";
import ContactFormFields from "./ContactFormFields";
import { Button } from "./ui/button";
import { H2 } from "./ui/heading";
import { useContactFormSubmit } from "./useContactFormSubmit";

// Must match the form name in public/__forms.html (Netlify Forms).
const FORM_NAME = "contact";

const DEFAULT_SUCCESS =
  "Danke für deine Nachricht! Ich melde mich so bald wie möglich.";

export type ContactFormProps = {
  title?: string;
  intro?: string;
  successMessage?: string;
};

export default function ContactForm({
  title,
  intro,
  successMessage = DEFAULT_SUCCESS,
}: ContactFormProps) {
  const { status, handleSubmit } = useContactFormSubmit();
  const id = useId();
  const sending = status === "sending";

  return (
    <section
      className="w-full px-6 py-12"
      aria-labelledby={title ? `${id}-heading` : undefined}
      aria-label={title ? undefined : "Kontaktformular"}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        {title && <H2 id={`${id}-heading`}>{title}</H2>}
        {intro && <p className="text-base-content/80">{intro}</p>}

        <form
          name={FORM_NAME}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />

          {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
          <div className="hidden" aria-hidden="true">
            <label>
              Nicht ausfüllen
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <p className="text-sm text-base-content/70">
            Pflichtfelder sind mit einem Sternchen (*) markiert.
          </p>

          <ContactFormFields idPrefix={id} />

          <Button
            type="submit"
            variant="primary"
            className="self-start"
            disabled={sending}
          >
            {sending && (
              <span className="loading loading-spinner" aria-hidden="true" />
            )}
            {sending ? "Wird gesendet …" : "Nachricht senden"}
          </Button>

          <div role="status" aria-live="polite" aria-atomic="true">
            {status === "success" && (
              <p className="alert alert-success">{successMessage}</p>
            )}
            {status === "error" && (
              <p className="alert alert-error">
                Das hat leider nicht geklappt. Bitte versuch es später noch
                einmal.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
