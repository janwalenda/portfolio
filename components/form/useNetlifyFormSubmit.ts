"use client";

import { useState, type FormEvent } from "react";
import { MAX_UPLOAD_BYTES } from "@/lib/formFields";

export type FormStatus = "idle" | "sending" | "success" | "error" | "tooLarge";

// Netlify Forms only accepts posts to a static file that declares the form.
// scripts/generate-netlify-forms.mts writes it from the forms in Sanity.
const NETLIFY_FORMS_ENDPOINT = "/__forms.html";

function uploadSize(data: FormData) {
  let bytes = 0;

  data.forEach((value) => {
    if (value instanceof File) bytes += value.size;
  });

  return bytes;
}

export function useNetlifyFormSubmit() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (uploadSize(data) > MAX_UPLOAD_BYTES) {
      setStatus("tooLarge");

      return;
    }

    setStatus("sending");

    try {
      // Sent as multipart/form-data so file uploads work; the browser sets
      // the Content-Type header with the boundary itself.
      const response = await fetch(NETLIFY_FORMS_ENDPOINT, {
        method: "POST",
        body: data,
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Form submission failed:", error);
      setStatus("error");
    }
  }

  return { status, handleSubmit };
}
