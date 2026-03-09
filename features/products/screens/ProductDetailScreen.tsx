import { useState } from "react";
import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useProduct } from "@/features/products/hooks/useProduct";
import { isValidCategoryName } from "@/features/products/utils/validCategoryName";
import { useCartStore } from "@/features/cart/store/cart-store";
import { IconButton } from "@/shared/ui/IconButton";
import { QuantityStepper } from "@/shared/ui/QuantityStepper";
import { AddToCartBar } from "@/shared/ui/AddToCartBar";
import { ErrorState } from "@/shared/ui/ErrorState";
import { EmptyState } from "@/shared/ui/EmptyState";
import { useToast } from "@/shared/ui/ToastProvider";
import { getErrorMessageForUser } from "@/shared/utils/getErrorMessageForUser";
import { colors, spacing, radius, typography } from "@/shared/theme";

export type ProductDetailScreenProps = {
  productId: string;
};

export function ProductDetailScreen({ productId }: ProductDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);
  const { data, isLoading, isError, error, refetch } = useProduct(productId);
  const isInCart = cartItems.some((i) => i.productId === productId);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  if (isError && error) {
    const description = getErrorMessageForUser(error, "Failed to load product. Try again.");

    return (
      <ErrorState
        description={description}
        primaryAction={{ label: "Try again", onPress: () => refetch() }}
        secondaryAction={{ label: "Back to catalog", onPress: () => router.replace("/") }}
      />
    );
  }

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading…</Text>
      </View>
    );
  }

  const product = data?.product;
  if (!product) {
    return (
      <EmptyState
        icon={<Ionicons name="cube-outline" size={40} color={colors.text.muted} />}
        title="Product not found"
        description="This product may have been removed or the link is invalid."
        primaryAction={{
          label: "Back to catalog",
          onPress: () => router.back(),
        }}
      />
    );
  }

  const image = Array.isArray(product.images) ? product.images[0] : undefined;

  const handleAddToCart = () => {
    addItem({
      productId: String(product.id),
      title: product.title,
      price: product.price,
      image,
      quantity,
    });
    toast.show({
      title: "Added to cart",
      description: `${product.title} (${quantity}) was added.`,
      variant: "success",
    });
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <IconButton
          icon={<Ionicons name="chevron-back" size={24} color={colors.text.primary} />}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          size={44}
          variant="secondary"
        />
        <IconButton
          icon={
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={22}
              color={colors.text.primary}
            />
          }
          onPress={() => setIsFavorite((v) => !v)}
          accessibilityLabel={isFavorite ? "Remove from favorites" : "Add to favorites"}
          size={44}
          variant="secondary"
        />
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: 100 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageBlock}>
          <View style={styles.imagePlaceholder}>
            {image ? <Image source={{ uri: image }} style={styles.cardImage} /> : <Text style={styles.imageEmoji}>🖼</Text>}
          </View>
        </View>
        <View style={styles.detailsBlock}>
          {isValidCategoryName(product.category?.name) && (
            <Text style={styles.category}>
              {product.category?.name.toUpperCase()}
            </Text>
          )}
          <Text style={styles.productName}>{product.title}</Text>
          <View style={styles.priceRatingRow}>
            <Text style={styles.price}>${product.price}</Text>
            <Text style={styles.ratingPlaceholder}>Rating — coming soon</Text>
          </View>
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
          <View style={styles.quantityRow}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <QuantityStepper
              value={quantity}
              onIncrement={() => setQuantity((q) => q + 1)}
              onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
              min={1}
              style={styles.stepper}
            />
          </View>
        </View>
      </ScrollView>
      <AddToCartBar price={product.price} onPress={handleAddToCart} isInCart={isInCart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.sm,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing["2xl"],
  },
  imageBlock: {
    backgroundColor: colors.surface,
    paddingBottom: 0,
  },
  imagePlaceholder: {
    aspectRatio: 1,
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
    fontSize: 64,
  },
  detailsBlock: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.base,
    paddingTop: spacing.xl,
    paddingBottom: spacing["2xl"],
  },
  category: {
    ...typography.caption,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  productName: {
    ...typography.heading,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  priceRatingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  price: {
    ...typography.heading,
    color: colors.text.primary,
  },
  ratingPlaceholder: {
    ...typography.caption,
    color: colors.text.muted,
  },
  sectionLabel: {
    ...typography.body,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.text.secondary,
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stepper: {
    minWidth: 120,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.base,
  },
});
