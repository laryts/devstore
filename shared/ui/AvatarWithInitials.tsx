import { View, Text, StyleSheet, type ViewStyle } from "react-native";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type AvatarWithInitialsProps = {
  /** 1–3 characters to show (e.g. "JD" for John Doe) */
  initials: string;
  size?: "small" | "medium" | "large";
  style?: ViewStyle;
};

const sizes = {
  small: { container: 36, fontSize: 14 },
  medium: { container: 44, fontSize: 18 },
  large: { container: 56, fontSize: 22 },
} as const;

export function AvatarWithInitials({
  initials,
  size = "small",
  style,
}: AvatarWithInitialsProps) {
  const display = initials.slice(0, 2).toUpperCase() || "?";
  const { container: side, fontSize } = sizes[size];

  return (
    <View style={[styles.wrapper, { width: side, height: side, borderRadius: side / 2 }, style]}>
      <Text style={[styles.text, { fontSize }]} numberOfLines={1}>
        {display}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    ...typography.bodyBold,
    color: colors.text.inverse,
  },
});
