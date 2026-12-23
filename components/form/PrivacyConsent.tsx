import NextLink from "next/link";
import { RequiredMark } from "./FieldShell";

export default function PrivacyConsent({ id }: { id: string }) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        name="privacy"
        type="checkbox"
        value="accepted"
        required
        className="checkbox mt-0.5"
      />
      <label htmlFor={id} className="text-sm">
        Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner
        Anfrage gespeichert und verarbeitet werden. Mehr dazu in der{" "}
        <NextLink href="/datenschutz" className="link">
          Datenschutzerklärung
        </NextLink>
        .<RequiredMark />
      </label>
    </div>
  );
}
