import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "@/shared/ui/Card";
import { IconButton } from "@/shared/ui/IconButton";
import { QuantityStepper } from "@/shared/ui/QuantityStepper";
import { colors, spacing, radius, typography } from "@/shared/theme";
import type { CartItem } from "@/features/cart/store/cart-store";

export type CartItemRowProps = {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const variantLine =
    item.size != null && item.color != null
      ? `Size: ${item.size} · Color: ${item.color}`
      : null;

  return (
    <Card elevated style={styles.card}>
      <View style={styles.row}>
        <View style={styles.imageWrap}>
          <View style={styles.imagePlaceholder}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.cardImage} /> : <Text style={styles.imageEmoji}>🖼</Text>}
          </View>
        </View>
        <View style={styles.details}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title ?? item.productId}
          </Text>
          {variantLine != null && (
            <Text style={styles.variant} numberOfLines={1}>
              {variantLine}
            </Text>
          )}
          <View style={styles.footer}>
            <Text style={styles.price}>
              ${item.price != null ? item.price.toFixed(0) : "—"}
            </Text>
            <QuantityStepper
              value={item.quantity}
              onIncrement={() => onQuantityChange(item.quantity + 1)}
              onDecrement={() => onQuantityChange(item.quantity - 1)}
              min={1}
              style={styles.stepper}
            />
            <IconButton
              icon={<Ionicons name="trash-outline" size={20} color={colors.text.muted} />}
              onPress={onRemove}
              accessibilityLabel="Remove item"
              size={36}
              variant="ghost"
            />
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.base,
  },
  row: {
    flexDirection: "row",
  },
  imageWrap: {
    marginRight: spacing.base,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: radius.sm,
    backgroundColor: colors.accentSubtle,
    justifyContent: "center",
    alignItems: "center",
  },
  cardImage: {
    width: "100%",
    height: "auto",
    aspectRatio: 1,
  },
  imageEmoji: {
    fontSize: 32,
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...typography.subtitle,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  variant: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  price: {
    ...typography.bodyBold,
    color: colors.text.primary,
    marginRight: spacing.sm,
  },
  stepper: {
    flex: 1,
    maxWidth: 120,
  },
});
