import { useState, useMemo } from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useInfiniteProducts, flattenInfiniteProducts } from "@/features/products/hooks/useProducts";
import { useCategories } from "@/features/products/hooks/useCategories";
import { useCartStore } from "@/features/cart/store/cart-store";
import { useCartItems } from "@/features/cart/hooks/useCart";
import { useAuthStore, type AuthUser } from "@/features/auth/store/auth-store";
import { SearchBar } from "@/shared/ui/SearchBar";
import { CategoryPill } from "@/shared/ui/CategoryPill";
import { ProductCard } from "@/shared/ui/ProductCard";
import { ProductSkeleton } from "@/shared/ui/ProductSkeleton";
import { Ionicons } from "@expo/vector-icons";
import { ErrorState } from "@/shared/ui/ErrorState";
import { AvatarWithInitials } from "@/shared/ui/AvatarWithInitials";
import { useToast } from "@/shared/ui/ToastProvider";
import { colors, spacing, typography } from "@/shared/theme";
import { isValidCategoryName } from "@/features/products/utils/validCategoryName";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue";

function getInitials(user: AuthUser): string {
  if (user.name?.trim()) {
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0]! + parts[1]![0]).toUpperCase();
    return (parts[0] ?? "?").slice(0, 2).toUpperCase();
  }
  const e = user.email.trim();
  if (!e) return "?";
  const [local] = e.split("@");
  if (local && local.length >= 2) return (local[0]! + local[1]).toUpperCase();
  return (local?.[0] ?? "?").toUpperCase();
}

const CATEGORY_ALL = "All";

const categoryTint: Record<string, string> = {
  Clothes: "#EDE8F5",
  Electronics: "#E8F5E9",
  Furniture: colors.accentSubtle,
};

function getCategoryTint(categoryName?: string): string {
  if (categoryName == null) return colors.accentSubtle;
  return categoryTint[categoryName] ?? colors.accentSubtle;
}

export function ProductListScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();
  const user = useAuthStore((s) => s.user);
  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartItems();
  const {
    data: infiniteData,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts();
  const { data: categoriesData } = useCategories();

  const products = flattenInfiniteProducts(infiniteData);
  const apiCategories = categoriesData?.categories ?? [];

  /** Pills: from API when available (id + name), else from product category names. */
  const categoryOptions = useMemo(() => {
    if (apiCategories.length > 0) {
      return [{ id: CATEGORY_ALL, name: "All" }, ...apiCategories];
    }
    const names = new Set(
      products
        .map((p) => p.category?.name)
        .filter((n): n is string => isValidCategoryName(n)),
    );
    return [{ id: CATEGORY_ALL, name: "All" }, ...Array.from(names).map((n) => ({ id: n, name: n }))];
  }, [apiCategories, products]);

  const [selectedCategoryId, setSelectedCategoryId] = useState(CATEGORY_ALL);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 300);
  const byCategory =
    selectedCategoryId === CATEGORY_ALL
      ? products
      : products.filter(
          (p) =>
            p.category?.id === selectedCategoryId ||
            (isValidCategoryName(p.category?.name) && p.category?.name === selectedCategoryId),
        );
  const searchLower = debouncedSearchQuery.trim().toLowerCase();
  const filteredProducts = searchLower
    ? byCategory.filter((p) => p.title.toLowerCase().includes(searchLower))
    : byCategory;

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    const name = user?.name ?? "User";
    if (hour < 12) return `Good morning, ${name}`;
    if (hour < 18) return `Good afternoon, ${name}`;
    if (hour < 20) return `Good evening, ${name}`;
    return `Good night, ${name}`;
  }, [user]);

  if (isError && error) {
    const desc = error instanceof Error ? error.message : String(error);
    const isNetworkError =
      /network|fetch|internet|connection|timeout/i.test(desc);

    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{greeting} 👋</Text>
            <Text style={styles.title}>DevStore</Text>
          </View>
        </View>
        <ErrorState
          kind={isNetworkError ? "network" : "default"}
          title={isNetworkError ? undefined : "Failed to load products"}
          description={
            isNetworkError
              ? undefined
              : "The server returned an unexpected error. Pull down to refresh or tap retry."
          }
          primaryAction={{ label: "Retry", onPress: () => refetch() }}
          primaryLeftIcon={
            <Ionicons name="refresh" size={20} color={colors.text.inverse} />
          }
          secondaryAction={
            isNetworkError
              ? {
                  label: "Go to Home",
                  onPress: () => {
                    refetch();
                    router.replace("/");
                  },
                }
              : undefined
          }
        />
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{greeting} 👋</Text>
            <Text style={styles.title}>DevStore</Text>
          </View>
          {user ? (
            <AvatarWithInitials initials={getInitials(user)} size="small" />
          ) : (
            <View style={styles.loginButton}>
              <Text style={styles.loginLabel}>Login</Text>
            </View>
          )}
        </View>
        <View style={styles.searchWrap}>
          <SearchBar editable={false} value="" />
        </View>
        <ProductSkeleton count={6} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>{greeting} 👋</Text>
          <Text style={styles.title}>DevStore</Text>
        </View>
        {user ? (
          <TouchableOpacity
            onPress={() => router.push("/profile")}
            accessibilityLabel="Profile"
            accessibilityRole="button"
          >
            <AvatarWithInitials initials={getInitials(user)} size="small" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => router.push("/(auth)/login")}
            style={styles.loginButton}
            accessibilityLabel="Log in"
            accessibilityRole="button"
          >
            <Text style={styles.loginLabel}>Login</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.searchWrap}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>
      <View style={styles.pillsWrap}>
        <FlatList
          horizontal
          data={categoryOptions}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsContent}
          renderItem={({ item }) => (
            <CategoryPill
              label={item.name}
              selected={selectedCategoryId === item.id}
              onPress={() => setSelectedCategoryId(item.id)}
            />
          )}
        />
      </View>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[styles.gridContent, { paddingBottom: insets.bottom + spacing["2xl"] }]}
        showsVerticalScrollIndicator={false}
        onEndReached={() => {
          if (!searchLower && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.4}
        ListFooterComponent={
          !searchLower && isFetchingNextPage ? (
            <View style={styles.loadingMore}>
              <ActivityIndicator size="small" color={colors.accent} />
            </View>
          ) : null
        }
        renderItem={({ item }) => {
          const image = Array.isArray(item.images) ? item.images[0] : undefined;
          return (
            <ProductCard
              categoryName={
                isValidCategoryName(item.category?.name) ? item.category?.name : undefined
              }
              title={item.title}
              price={item.price}
              imagePlaceholder={image ? <Image source={{ uri: image }} style={styles.cardImage} /> : <Text style={styles.cardEmoji}>🖼</Text>}
              imageBackgroundColor={getCategoryTint(item.category?.name)}
              onPress={() =>
                router.push({ pathname: "/products/[id]", params: { id: String(item.id) } })
              }
              onAddPress={() => {
                addItem({
                  productId: String(item.id),
                  title: item.title,
                  price: item.price,
                  image: image,
                });
                toast.show({
                  title: "Added to cart",
                  description: `${item.title} was added.`,
                  variant: "success",
                });
              }}
              isInCart={cartItems.some((i) => i.productId === String(item.id))}
              style={styles.gridCard}
            />
          );
        }}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No products</Text>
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
    paddingTop: spacing.base,
    paddingBottom: spacing.sm,
  },
  headerLeft: {
    flex: 1,
  },
  loginButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.base,
  },
  loginLabel: {
    ...typography.bodyBold,
    color: colors.info,
  },
  greeting: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.display,
    color: colors.text.primary,
  },
  searchWrap: {
    paddingHorizontal: spacing.base,
    marginBottom: spacing.base,
  },
  pillsWrap: {
    marginBottom: spacing.base,
  },
  pillsContent: {
    paddingHorizontal: spacing.base,
    gap: spacing.sm,
    flexDirection: "row",
    paddingRight: spacing.xl,
  },
  gridContent: {
    paddingHorizontal: spacing.base,
    gap: spacing.base,
  },
  gridRow: {
    gap: spacing.base,
    marginBottom: spacing.base,
  },
  gridCard: {
    flex: 1,
  },
  cardEmoji: {
    fontSize: 40,
  },
  cardImage: {
    width: "100%",
    height: "auto",
    aspectRatio: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
  },
  loadingMore: {
    paddingVertical: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
});
