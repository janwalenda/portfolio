/**
 * DaisyUI color tokens that can be edited in the Sanity design system.
 * Shared by the Studio schema and the frontend, so it must stay free of
 * server- or browser-only imports.
 */

export type ThemeMode = "light" | "dark";

export type ColorGroup = "base" | "brand" | "status";

export type ColorToken = {
  /** Sanity field name. */
  name: string;
  /** DaisyUI CSS custom property. */
  cssVar: `--color-${string}`;
  title: string;
  group: ColorGroup;
  /** Name of the token this one is the text color for (contrast check). */
  contentFor?: string;
};

const pair = (
  name: string,
  cssName: string,
  title: string,
  group: ColorGroup,
): ColorToken[] => [
  { name, cssVar: `--color-${cssName}`, title, group },
  {
    name: `${name}Content`,
    cssVar: `--color-${cssName}-content`,
    title: `${title} content`,
    group,
    contentFor: name,
  },
];

export const colorTokens: ColorToken[] = [
  {
    name: "base100",
    cssVar: "--color-base-100",
    title: "Base 100",
    group: "base",
  },
  {
    name: "base200",
    cssVar: "--color-base-200",
    title: "Base 200",
    group: "base",
  },
  {
    name: "base300",
    cssVar: "--color-base-300",
    title: "Base 300",
    group: "base",
  },
  {
    name: "baseContent",
    cssVar: "--color-base-content",
    title: "Base content",
    group: "base",
    contentFor: "base100",
  },
  ...pair("primary", "primary", "Primary", "brand"),
  ...pair("secondary", "secondary", "Secondary", "brand"),
  ...pair("accent", "accent", "Accent", "brand"),
  ...pair("neutral", "neutral", "Neutral", "brand"),
  ...pair("info", "info", "Info", "status"),
  ...pair("success", "success", "Success", "status"),
  ...pair("warning", "warning", "Warning", "status"),
  ...pair("error", "error", "Error", "status"),
];

export type ThemeColors = Partial<Record<string, string>>;

/** The values from `app/globals.css`, used as Studio defaults. */
export const defaultThemeColors: Record<ThemeMode, Record<string, string>> = {
  light: {
    base100: "oklch(100% 0 0)",
    base200: "oklch(98% 0 0)",
    base300: "oklch(95% 0 0)",
    baseContent: "oklch(21% 0.006 285.885)",
    primary: "oklch(45% 0.24 277.023)",
    primaryContent: "oklch(93% 0.034 272.788)",
    secondary: "oklch(65% 0.241 354.308)",
    secondaryContent: "oklch(94% 0.028 342.258)",
    accent: "oklch(77% 0.152 181.912)",
    accentContent: "oklch(38% 0.063 188.416)",
    neutral: "oklch(14% 0.005 285.823)",
    neutralContent: "oklch(92% 0.004 286.32)",
    info: "oklch(74% 0.16 232.661)",
    infoContent: "oklch(29% 0.066 243.157)",
    success: "oklch(76% 0.177 163.223)",
    successContent: "oklch(37% 0.077 168.94)",
    warning: "oklch(82% 0.189 84.429)",
    warningContent: "oklch(41% 0.112 45.904)",
    error: "oklch(71% 0.194 13.428)",
    errorContent: "oklch(27% 0.105 12.094)",
  },
  dark: {
    base100: "oklch(14% 0.005 285.823)",
    base200: "oklch(12% 0.042 264.695)",
    base300: "oklch(98% 0.003 247.858)",
    baseContent: "oklch(98% 0.003 247.858)",
    primary: "#ff0000",
    primaryContent: "oklch(96% 0.018 272.314)",
    secondary: "#6f003c",
    secondaryContent: "oklch(94% 0.028 342.258)",
    accent: "#00b19c",
    accentContent: "#004b5b",
    neutral: "oklch(14% 0.005 285.823)",
    neutralContent: "oklch(92% 0.004 286.32)",
    info: "#d4d4ff",
    infoContent: "oklch(29% 0.066 243.157)",
    success: "oklch(76% 0.177 163.223)",
    successContent: "oklch(37% 0.077 168.94)",
    warning: "oklch(82% 0.189 84.429)",
    warningContent: "oklch(41% 0.112 45.904)",
    error: "oklch(71% 0.194 13.428)",
    errorContent: "oklch(27% 0.105 12.094)",
  },
};
