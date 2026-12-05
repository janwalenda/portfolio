"use client";

import { useVisualEditingEnvironment } from "next-sanity/hooks";

export function DisableDraftMode() {
  const environment = useVisualEditingEnvironment();

  // Only show the disable draft mode button when outside of Presentation Tool
  if (
    environment === "presentation-iframe" ||
    environment === "presentation-window"
  ) {
    return null;
  }

  // A plain anchor on purpose: next/link would prefetch this route handler,
  // which runs it and disables draft mode as soon as the button renders, and a
  // client-side navigation would keep the draft-mode layout until a reload.
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- route handler, not a page
    <a
      href="/api/draft-mode/disable"
      className="fixed bottom-4 right-4 bg-gray-50 px-4 py-2"
    >
      Disable Draft Mode
    </a>
  );
}
