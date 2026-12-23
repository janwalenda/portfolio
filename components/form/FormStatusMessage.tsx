import { type FormStatus } from "./useNetlifyFormSubmit";

const DEFAULT_SUCCESS =
  "Danke für deine Nachricht! Ich melde mich so bald wie möglich.";

const ERRORS: Partial<Record<FormStatus, string>> = {
  error: "Das hat leider nicht geklappt. Bitte versuch es später noch einmal.",
  tooLarge:
    "Die Dateien sind zusammen größer als 8 MB. Bitte wähle kleinere Dateien aus.",
};

export default function FormStatusMessage({
  status,
  successMessage = DEFAULT_SUCCESS,
}: {
  status: FormStatus;
  successMessage?: string;
}) {
  const error = ERRORS[status];

  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {status === "success" && (
        <p className="alert alert-success">{successMessage}</p>
      )}
      {error && <p className="alert alert-error">{error}</p>}
    </div>
  );
}
