import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type AddToCartBarProps = {
  price: number;
  onPress: () => void;
  /** When true, shows "In cart" state with checkmark; button is disabled. */
  isInCart?: boolean;
};

export function AddToCartBar({ price, onPress, isInCart = false }: AddToCartBarProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={onPress}
        disabled={isInCart}
        style={({ pressed }) => [
          styles.bar,
          isInCart && styles.barInCart,
          pressed && !isInCart && styles.barPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={isInCart ? "In cart" : `Add to Cart — $${price}`}
        accessibilityState={{ disabled: isInCart }}
      >
        <Ionicons
          name={isInCart ? "checkmark-circle" : "bag-outline"}
          size={22}
          color={isInCart ? colors.text.secondary : colors.text.inverse}
        />
        <Text style={[styles.label, isInCart && styles.labelInCart]}>
          {isInCart ? "In cart" : `Add to Cart — $${price}`}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.base,
    paddingBottom: spacing["2xl"],
    backgroundColor: colors.surface,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xl,
  },
  barInCart: {
    backgroundColor: colors.accentSubtle,
    opacity: 0.9,
  },
  barPressed: {
    opacity: 0.85,
  },
  label: {
    ...typography.subtitle,
    color: colors.text.inverse,
    fontWeight: "600",
  },
  labelInCart: {
    color: colors.text.secondary,
  },
});
