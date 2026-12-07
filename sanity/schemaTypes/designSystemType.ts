import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType } from "sanity";
import { defaultThemeColors } from "@/lib/designSystem/tokens";

/**
 * Singleton with the site's color tokens for light and dark mode. Unset
 * colors fall back to the defaults in `app/globals.css`.
 */
export const designSystemType = defineType({
  name: "designSystem",
  title: "Design System",
  type: "document",
  icon: ColorWheelIcon,
  fields: [
    defineField({
      name: "light",
      title: "Light mode",
      type: "themeColors",
      initialValue: defaultThemeColors.light,
    }),
    defineField({
      name: "dark",
      title: "Dark mode",
      type: "themeColors",
      initialValue: defaultThemeColors.dark,
    }),
  ],
  preview: {
    prepare: () => ({ title: "Design System" }),
  },
});
