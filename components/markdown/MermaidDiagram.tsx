"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";

/**
 * Renders a Mermaid diagram in the browser. The `mermaid` library is loaded
 * only on pages that contain a diagram; until it has rendered (or if it fails)
 * the diagram source is shown as a code block.
 */
export default function MermaidDiagram({ chart }: { chart: string }) {
  const { resolvedTheme } = useTheme();
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: resolvedTheme === "dark" ? "dark" : "default",
        });

        const result = await mermaid.render(id, chart);

        if (!cancelled) setSvg(result.svg);
      })
      .catch((error: unknown) => {
        console.error("Failed to render Mermaid diagram:", error);

        if (!cancelled) setSvg(null);
      });

    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  if (!svg) {
    return (
      <pre className="my-6 overflow-x-auto rounded-lg p-4">
        <code>{chart}</code>
      </pre>
    );
  }

  return (
    <figure
      className="not-prose my-6 flex justify-center overflow-x-auto"
      role="img"
      aria-label="Diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
