import { View, Text, ScrollView, FlatList, StyleSheet } from "react-native";
import { Href, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCartItems, useCartCount } from "@/features/cart/hooks/useCart";
import { useCartStore } from "@/features/cart/store/cart-store";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { CartItemRow } from "@/shared/ui/CartItemRow";
import { OrderSummary } from "@/shared/ui/OrderSummary";
import { Button } from "@/shared/ui/Button";
import { EmptyState } from "@/shared/ui/EmptyState";
import { colors, spacing, typography } from "@/shared/theme";

export function CartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const items = useCartItems();
  const count = useCartCount();
  const { removeItem, updateQuantity } = useCartStore();

  const handleCheckout = () => {
    if (!user) {
      router.push({ pathname: "/(auth)/login", params: { redirect: "cart" } });
      return;
    }
    router.push("/(tabs)/cart/checkout-success");
  };

  if (items.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Cart</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>0 items</Text>
          </View>
        </View>
        <EmptyState
          icon={<Ionicons name="cart-outline" size={40} color={colors.text.muted} />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start exploring our catalog."
          primaryAction={{
            label: "Browse Products",
            onPress: () => router.push("/(tabs)/index" as Href),
          }}
        />
      </View>
    );
  }

  const subtotal = items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0);
  const total = subtotal;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Cart</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count} items</Text>
        </View>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.productId}
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing["2xl"] },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            onQuantityChange={(qty) => updateQuantity(item.productId, qty)}
            onRemove={() => removeItem(item.productId)}
          />
        )}
        ListFooterComponent={
          <View>
            <View style={styles.divider} />
            <OrderSummary
              subtotal={subtotal}
              shippingLabel="Free"
              shippingFree
              total={total}
            />
            <Button
              label="Checkout"
              onPress={handleCheckout}
              leftIcon={<Ionicons name="receipt-outline" size={20} color={colors.text.inverse} />}
              fullWidth
              style={styles.checkoutButton}
            />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.base,
  },
  title: {
    ...typography.heading,
    color: colors.text.primary,
  },
  badge: {
    backgroundColor: colors.accentSubtle,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 9999,
  },
  badgeText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing["2xl"],
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  checkoutButton: {
    marginTop: spacing.xl,
  },
});
