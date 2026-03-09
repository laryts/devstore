import { View, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { colors, spacing, radius, elevation } from "@/shared/theme";

export type CardProps = {
  children: React.ReactNode;
  /** Elevated card uses shadow instead of border */
  elevated?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Presentation-only container card. Uses design tokens. */
export function Card({ children, elevated = false, style }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        elevated ? [styles.elevated, elevation.sm] : styles.bordered,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.base,
  },
  bordered: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  elevated: {
    ...elevation.sm,
  },
});
