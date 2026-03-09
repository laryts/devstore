import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Href, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCartStore } from "@/features/cart/store/cart-store";
import { Button } from "@/shared/ui/Button";
import { colors, spacing, radius, typography, elevation } from "@/shared/theme";

/**
 * Shown after checkout. Clears the cart on mount and offers a CTA to return to the catalog.
 */
export function CheckoutSuccessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const goToCatalog = () => {
    router.replace("/(tabs)/index" as Href);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.xl }]}>
      <View style={styles.iconWrap}>
        <Ionicons name="checkmark-circle" size={64} color={colors.success} />
      </View>
      <Text style={styles.title}>Compra realizada com sucesso</Text>
      <Text style={styles.description}>
        Obrigado pela sua compra. Você receberá um e-mail com os detalhes do pedido.
      </Text>
      <Button
        label="Continuar comprando"
        onPress={goToCatalog}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    backgroundColor: colors.successBg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
    ...elevation.xs,
  },
  title: {
    ...typography.title,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  description: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.base,
  },
  button: {
    minWidth: 200,
  },
});
