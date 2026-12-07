import { defineField, defineType } from "sanity";
import { CssColorInput } from "../components/CssColorInput";
import {
  contrastRatio,
  MIN_TEXT_CONTRAST,
  normalizeColor,
} from "@/lib/designSystem/colors";
import { colorTokens, type ColorToken } from "@/lib/designSystem/tokens";

function colorField(token: ColorToken) {
  return defineField({
    name: token.name,
    title: token.title,
    type: "string",
    fieldset: token.group,
    description: token.contentFor
      ? `${token.cssVar} · text on ${token.contentFor}`
      : token.cssVar,
    components: { input: CssColorInput },
    validation: (Rule) => [
      Rule.custom((value) =>
        value && !normalizeColor(value)
          ? "Not a valid CSS color (hex, rgb(), hsl(), oklch(), …)"
          : true,
      ),
      Rule.custom((value, context) => {
        if (!token.contentFor) return true;

        const parent = context.parent as Record<string, unknown> | undefined;
        const ratio = contrastRatio(value, parent?.[token.contentFor]);

        if (ratio === undefined || ratio >= MIN_TEXT_CONTRAST) return true;

        return `Contrast with ${token.contentFor} is ${ratio.toFixed(2)}:1, below WCAG AA (${MIN_TEXT_CONTRAST}:1)`;
      }).warning(),
    ],
  });
}

/** DaisyUI color tokens for one theme (light or dark). */
export const themeColorsType = defineType({
  name: "themeColors",
  title: "Theme colors",
  type: "object",
  fieldsets: [
    { name: "base", title: "Base", options: { collapsible: true } },
    { name: "brand", title: "Brand", options: { collapsible: true } },
    { name: "status", title: "Status", options: { collapsible: true } },
  ],
  fields: colorTokens.map(colorField),
});
