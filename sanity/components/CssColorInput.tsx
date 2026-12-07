import { Box, Card, Flex, Text, TextInput } from "@sanity/ui";
import { formatHex, parse } from "culori";
import { type ChangeEvent, useCallback } from "react";
import { set, type StringInputProps, unset } from "sanity";
import { normalizeColor } from "@/lib/designSystem/colors";

/**
 * String input for any CSS color (hex, rgb, hsl, oklch, …) with a live swatch
 * and a native color picker. The picker writes hex; typed values are kept as
 * entered, so oklch colors keep their precision.
 */
export function CssColorInput(props: StringInputProps) {
  const { elementProps, onChange, value = "" } = props;
  const color = normalizeColor(value);
  const parsed = color ? parse(color) : undefined;
  const hex = parsed ? formatHex(parsed) : "#000000";

  const handleText = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const next = event.currentTarget.value;

      onChange(next ? set(next) : unset());
    },
    [onChange],
  );

  const handlePicker = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange(set(event.currentTarget.value));
    },
    [onChange],
  );

  return (
    <Flex gap={2} align="center">
      <Card
        radius={2}
        shadow={1}
        style={{
          width: 35,
          height: 35,
          flexShrink: 0,
          background: color ?? "transparent",
        }}
        title={color ? `Swatch for ${color}` : "No valid color"}
      />
      <Box flex={1}>
        <TextInput
          {...elementProps}
          value={value}
          onChange={handleText}
          placeholder="e.g. oklch(45% 0.24 277) or #422ad5"
        />
      </Box>
      <input
        type="color"
        value={hex}
        onChange={handlePicker}
        aria-label="Pick a color"
        style={{ width: 35, height: 35, padding: 0, border: 0 }}
      />
      {value && !color && (
        <Text size={1} muted>
          Invalid
        </Text>
      )}
    </Flex>
  );
}
