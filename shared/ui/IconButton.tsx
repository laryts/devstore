import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { colors, radius, TOUCH_MIN_PT } from "@/shared/theme";

export type IconButtonProps = {
  /** Icon element (e.g. from lucide-react-native). Visual size typically 20–24. */
  icon: React.ReactNode;
  onPress: () => void;
  /** Accessibility label (required for non-text elements) */
  accessibilityLabel: string;
  /** Visual size of the icon container. Touch area is extended to min 44pt via hitSlop. */
  size?: number;
  variant?: "ghost" | "secondary";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const HIT_SLOP_44 = { top: 10, bottom: 10, left: 10, right: 10 };

/** Icon-only button. Touch target always ≥ 44pt via hitSlop when needed. */
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = 44,
  variant = "ghost",
  disabled = false,
  style,
}: IconButtonProps) {
  const needHitSlop = size < TOUCH_MIN_PT;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={needHitSlop ? HIT_SLOP_44 : undefined}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        variant === "secondary" && styles.secondary,
        {
          width: size,
          height: size,
          borderRadius: radius.sm,
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  secondary: {
    backgroundColor: colors.accentSubtle,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.4,
  },
});
