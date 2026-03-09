import { View, Text, Pressable, StyleSheet, type ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "@/shared/ui/Card";
import { colors, spacing, radius, typography, elevation } from "@/shared/theme";

export type ProductCardProps = {
  categoryName?: string;
  title: string;
  price: number;
  imagePlaceholder?: React.ReactNode;
  imageBackgroundColor?: string;
  onPress: () => void;
  onAddPress: () => void;
  /** When true, shows checkmark and "in cart" state instead of add button */
  isInCart?: boolean;
  style?: ViewStyle;
};

/** Grid product card for Home: image area, category, title, price, add button. */
export function ProductCard({
  categoryName,
  title,
  price,
  imagePlaceholder,
  imageBackgroundColor = colors.accentSubtle,
  onPress,
  onAddPress,
  isInCart = false,
  style,
}: ProductCardProps) {
  return (
    <Card elevated style={[styles.card, style]}>
      <Pressable onPress={onPress} style={styles.content}>
        <View style={[styles.imageArea, { backgroundColor: imageBackgroundColor }]}>
          {imagePlaceholder ?? <Text style={styles.emoji}>🖼</Text>}
        </View>
        {categoryName != null && categoryName !== "" && (
          <Text style={styles.category} numberOfLines={1}>
            {categoryName.toUpperCase()}
          </Text>
        )}
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>${price}</Text>
          <Pressable
            onPress={onAddPress}
            style={({ pressed }) => [
              styles.addButton,
              isInCart && styles.addButtonInCart,
              pressed && styles.addButtonPressed,
            ]}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel={isInCart ? "In cart" : "Add to cart"}
          >
            <Ionicons
              name={isInCart ? "checkmark" : "add"}
              size={20}
              color={colors.text.inverse}
            />
          </Pressable>
        </View>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    ...elevation.sm,
  },
  content: {
    flex: 1,
  },
  imageArea: {
    borderRadius: radius.sm,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  emoji: {
    fontSize: 40,
  },
  category: {
    ...typography.caption,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.subtitle,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    ...typography.title,
    color: colors.text.primary,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonInCart: {
    backgroundColor: colors.success,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
});
