"use client";

import { useState, type FormEvent } from "react";

export type ContactFormStatus = "idle" | "sending" | "success" | "error";

// Netlify Forms only accepts posts to a static file that declares the form,
// see public/__forms.html.
const NETLIFY_FORMS_ENDPOINT = "/__forms.html";

export function useContactFormSubmit() {
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new URLSearchParams();

    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    setStatus("sending");

    try {
      const response = await fetch(NETLIFY_FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  }

  return { status, handleSubmit };
}
