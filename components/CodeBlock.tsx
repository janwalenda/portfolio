"use client";
import { Button } from "./ui/button";
import { Icon } from "@iconify/react";
import { type CSSProperties, type ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Code block with a copy button. Renders either a Portable Text `code` value
 * or pre-rendered (e.g. syntax-highlighted) children.
 */
export default function CodeBlock({
  value,
  children,
  className,
  style,
}: {
  value?: {
    code?: string;
  };
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const handleClick = () => {
    navigator.clipboard.writeText(
      value?.code ?? preRef.current?.innerText ?? "",
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4">
      <pre
        ref={preRef}
        className={cn(
          "overflow-x-auto max-w-full p-4 rounded-lg border border-base-content/15",
          className,
        )}
        style={style}
      >
        {children ?? <code>{value?.code}</code>}
      </pre>
      <Button
        type="button"
        variant="default"
        className="absolute right-2 top-2 z-10 transition-all duration-300"
        onClick={handleClick}
        aria-label={copied ? "Code kopiert" : "Code kopieren"}
      >
        <Icon
          icon={copied ? "heroicons:check" : "heroicons:clipboard-document"}
          className="size-6"
          aria-hidden
        />
      </Button>
    </div>
  );
}
