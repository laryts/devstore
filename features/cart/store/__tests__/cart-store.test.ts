/**
 * Unit tests for the cart Zustand store (addItem, removeItem, updateQuantity, clearCart).
 * AsyncStorage is mocked so Jest does not load the native module; persist uses in-memory storage.
 */

const memory: Record<string, string> = {};

jest.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: (key: string) => Promise.resolve(memory[key] ?? null),
    setItem: (key: string, value: string) => {
      memory[key] = value;
      return Promise.resolve();
    },
    removeItem: (key: string) => {
      delete memory[key];
      return Promise.resolve();
    },
  },
}));

jest.mock("zustand/middleware", () => {
  const actual = jest.requireActual<typeof import("zustand/middleware")>("zustand/middleware");
  const middlewareMemory: Record<string, string> = {};
  return {
    ...actual,
    createJSONStorage: () => ({
      getItem: (name: string) => Promise.resolve(middlewareMemory[name] ?? null),
      setItem: (name: string, value: string) => {
        middlewareMemory[name] = value;
        return Promise.resolve();
      },
      removeItem: (name: string) => {
        delete middlewareMemory[name];
        return Promise.resolve();
      },
    }),
  };
});

import { useCartStore } from "../cart-store";

function getItems() {
  return useCartStore.getState().items;
}

beforeEach(() => {
  useCartStore.getState().clearCart();
});

describe("cart-store", () => {
  describe("addItem", () => {
    it("adds a new item with quantity 1 when productId is not in cart", () => {
      useCartStore.getState().addItem({
        productId: "1",
        title: "Shirt",
        price: 29,
      });
      const items = getItems();
      expect(items).toHaveLength(1);
      expect(items[0]).toMatchObject({ productId: "1", quantity: 1, title: "Shirt", price: 29 });
    });

    it("increments quantity when adding same productId again", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      const items = getItems();
      expect(items).toHaveLength(1);
      expect(items[0]?.quantity).toBe(2);
    });

    it("uses explicit quantity when provided", () => {
      useCartStore.getState().addItem({
        productId: "1",
        title: "Shirt",
        price: 29,
        quantity: 3,
      });
      const items = getItems();
      expect(items[0]?.quantity).toBe(3);
    });

    it("adds a second product as a separate line item", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().addItem({ productId: "2", title: "Hat", price: 15 });
      const items = getItems();
      expect(items).toHaveLength(2);
      expect(items.map((i) => i.productId)).toEqual(["1", "2"]);
    });
  });

  describe("removeItem", () => {
    it("removes the item with the given productId", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().removeItem("1");
      expect(getItems()).toHaveLength(0);
    });

    it("leaves other items unchanged", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().addItem({ productId: "2", title: "Hat", price: 15 });
      useCartStore.getState().removeItem("1");
      const items = getItems();
      expect(items).toHaveLength(1);
      expect(items[0]?.productId).toBe("2");
    });
  });

  describe("updateQuantity", () => {
    it("updates quantity for the given productId", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().updateQuantity("1", 5);
      expect(getItems()[0]?.quantity).toBe(5);
    });

    it("removes item when quantity is set to 0 or less", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().updateQuantity("1", 0);
      expect(getItems()).toHaveLength(0);
    });
  });

  describe("clearCart", () => {
    it("removes all items", () => {
      useCartStore.getState().addItem({ productId: "1", title: "Shirt", price: 29 });
      useCartStore.getState().addItem({ productId: "2", title: "Hat", price: 15 });
      useCartStore.getState().clearCart();
      expect(getItems()).toHaveLength(0);
    });
  });
});
