import { StyleSheet, type ViewStyle, type TextStyle } from "react-native";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type ButtonVariant = "primary" | "secondary" | "destructive" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const sizeConfig = {
  sm: {
    height: 36,
    paddingHorizontal: spacing.md,
    labelStyle: typography.bodyBold,
    iconSize: 16,
  },
  md: {
    height: 44,
    paddingHorizontal: spacing.lg,
    labelStyle: typography.bodyBold,
    iconSize: 18,
  },
  lg: {
    height: 52,
    paddingHorizontal: spacing.xl,
    labelStyle: typography.subtitle,
    iconSize: 20,
  },
} as const;

export const variantStyles: Record<
  ButtonVariant,
  { container: ViewStyle; label: TextStyle }
> = {
  primary: {
    container: {
      backgroundColor: colors.accent,
      borderWidth: 0,
      borderRadius: radius.md,
    },
    label: { color: colors.text.inverse },
  },
  secondary: {
    container: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: radius.md,
    },
    label: { color: colors.text.primary },
  },
  destructive: {
    container: {
      backgroundColor: colors.errorBg,
      borderWidth: 1.5,
      borderColor: colors.error + "66",
      borderRadius: radius.md,
    },
    label: { color: colors.error },
  },
  ghost: {
    container: {
      backgroundColor: "transparent",
      borderWidth: 0,
      borderRadius: radius.md,
    },
    label: { color: colors.text.primary },
  },
};

export function getSizeConfig(size: ButtonSize) {
  return sizeConfig[size];
}

export const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  fullWidth: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.4,
  },
  iconLeft: {
    marginRight: spacing.xs,
  },
  iconRight: {
    marginLeft: spacing.xs,
  },
});
