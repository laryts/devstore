import { View, Text, Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { colors, spacing, radius, typography, TOUCH_MIN_PT } from "@/shared/theme";

export type QuantityStepperProps = {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const HIT_SLOP = { top: 10, bottom: 10, left: 10, right: 10 };

/** Stepper for quantity selection. Min touch 44pt on buttons. */
export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  max = 99,
  disabled = false,
  style,
}: QuantityStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <View style={[styles.container, style]} accessibilityRole="adjustable" accessibilityLabel={`Quantity: ${value}`}>
      <Pressable
        onPress={onDecrement}
        disabled={disabled || !canDecrement}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        accessibilityState={{ disabled: disabled || !canDecrement }}
        style={({ pressed }) => [
          styles.button,
          (!canDecrement || disabled) && styles.buttonDisabled,
          pressed && canDecrement && !disabled && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonLabel, (!canDecrement || disabled) && styles.buttonLabelDisabled]}>−</Text>
      </Pressable>
      <Text style={styles.value} accessibilityLabel={`${value}`}>
        {value}
      </Text>
      <Pressable
        onPress={onIncrement}
        disabled={disabled || !canIncrement}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        accessibilityState={{ disabled: disabled || !canIncrement }}
        style={({ pressed }) => [
          styles.button,
          (!canIncrement || disabled) && styles.buttonDisabled,
          pressed && canIncrement && !disabled && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonLabel, (!canIncrement || disabled) && styles.buttonLabelDisabled]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    minWidth: TOUCH_MIN_PT,
    minHeight: TOUCH_MIN_PT,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonLabel: {
    ...typography.subtitle,
    color: colors.text.primary,
  },
  buttonLabelDisabled: {
    color: colors.text.muted,
  },
  value: {
    ...typography.bodyBold,
    color: colors.text.primary,
    minWidth: 28,
    textAlign: "center",
  },
});
