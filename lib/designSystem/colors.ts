import { parse, wcagContrast } from "culori";
import { colorTokens, type ThemeColors, type ThemeMode } from "./tokens";

/** WCAG AA minimum contrast for normal text. */
export const MIN_TEXT_CONTRAST = 4.5;

/**
 * Only characters that can appear in a CSS color function or hex value. This
 * keeps values from breaking out of the generated declaration.
 */
const safeColorPattern = /^[#a-z0-9().,%\s/+-]+$/i;

/** Returns the trimmed color if it is a valid, safe CSS color. */
export function normalizeColor(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  const color = value.trim();

  if (!color || !safeColorPattern.test(color) || !parse(color)) {
    return undefined;
  }

  return color;
}

/** WCAG contrast ratio between two CSS colors, or undefined if invalid. */
export function contrastRatio(a: unknown, b: unknown): number | undefined {
  const colorA = normalizeColor(a);
  const colorB = normalizeColor(b);

  if (!colorA || !colorB) return undefined;

  return wcagContrast(colorA, colorB);
}

function declarations(colors: ThemeColors | null | undefined) {
  return colorTokens
    .map((token) => {
      const color = normalizeColor(colors?.[token.name]);

      return color ? `${token.cssVar}: ${color};` : null;
    })
    .filter(Boolean)
    .join(" ");
}

/**
 * Builds CSS that overrides the DaisyUI theme variables with the colors set in
 * Sanity. Unset or invalid colors keep the defaults from `globals.css`.
 */
export function buildThemeCss(
  themes: Partial<Record<ThemeMode, ThemeColors | null>> | null | undefined,
): string {
  const light = declarations(themes?.light);
  const dark = declarations(themes?.dark);
  const rules: string[] = [];

  if (light) {
    rules.push(`:root:not([data-theme="dark"]) { ${light} }`);
  }

  if (dark) {
    rules.push(`:root[data-theme="dark"] { ${dark} }`);
    rules.push(
      `@media (prefers-color-scheme: dark) { :root:not([data-theme]) { ${dark} } }`,
    );
  }

  return rules.join("\n");
}
