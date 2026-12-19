import NextLink from "next/link";
import Field, { RequiredMark } from "./ContactFormField";

export default function ContactFormFields({ idPrefix }: { idPrefix: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <>
      <Field id={id("name")} label="Name" required>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={200}
          className="input w-full"
        />
      </Field>

      <Field id={id("email")} label="E-Mail" required>
        <input
          id={id("email")}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          className="input w-full"
        />
      </Field>

      <Field id={id("subject")} label="Betreff">
        <input
          id={id("subject")}
          name="subject"
          type="text"
          maxLength={200}
          className="input w-full"
        />
      </Field>

      <Field id={id("message")} label="Nachricht" required>
        <textarea
          id={id("message")}
          name="message"
          required
          rows={6}
          maxLength={5000}
          className="textarea w-full"
        />
      </Field>

      <div className="flex items-start gap-3">
        <input
          id={id("privacy")}
          name="privacy"
          type="checkbox"
          value="accepted"
          required
          className="checkbox mt-0.5"
        />
        <label htmlFor={id("privacy")} className="text-sm">
          Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner
          Anfrage gespeichert und verarbeitet werden. Mehr dazu in der{" "}
          <NextLink href="/datenschutz" className="link">
            Datenschutzerklärung
          </NextLink>
          .<RequiredMark />
        </label>
      </div>
    </>
  );
}
