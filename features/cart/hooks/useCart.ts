import { useCartStore, type CartItem } from "@/features/cart/store/cart-store";

export function useCart() {
  return useCartStore();
}

export function useCartItems(): CartItem[] {
  return useCartStore((state) => state.items);
}

export function useCartCount(): number {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
}
