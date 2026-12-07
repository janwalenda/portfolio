import { buildThemeCss } from "@/lib/designSystem/colors";
import { type ThemeColors } from "@/lib/designSystem/tokens";

/**
 * Overrides the DaisyUI color variables with the colors from the Sanity
 * design system. Rendered in the body, after the stylesheet, so it wins; the
 * values are validated as CSS colors before they are written.
 */
export default function DesignSystemStyle({
  light,
  dark,
}: {
  light?: ThemeColors | null;
  dark?: ThemeColors | null;
}) {
  const css = buildThemeCss({ light, dark });

  if (!css) return null;

  return (
    <style
      id="design-system"
      // Values are validated by normalizeColor and cannot contain "<".
      dangerouslySetInnerHTML={{ __html: css }}
    />
  );
}
