import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "@/shared/theme";

export type OrderSummaryProps = {
  subtotal: number;
  shippingLabel?: string;
  shippingFree?: boolean;
  total: number;
};

export function OrderSummary({
  subtotal,
  shippingLabel = "Free",
  shippingFree = true,
  total,
}: OrderSummaryProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={styles.label}>Subtotal</Text>
        <Text style={styles.value}>${subtotal.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Shipping</Text>
        <Text style={[styles.value, shippingFree && styles.shippingFree]}>{shippingLabel}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: spacing.base,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.body,
    color: colors.text.secondary,
  },
  value: {
    ...typography.bodyBold,
    color: colors.text.primary,
  },
  shippingFree: {
    color: colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  totalLabel: {
    ...typography.bodyBold,
    color: colors.text.primary,
  },
  totalValue: {
    ...typography.title,
    color: colors.text.primary,
  },
});
