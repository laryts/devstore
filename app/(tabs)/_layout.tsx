import { useEffect } from "react";
import * as Linking from "expo-linking";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { useCartCount } from "@/features/cart/hooks/useCart";

export default function TabsLayout() {
  const cartCount = useCartCount();
  const url = Linking.useURL();

  useEffect(() => {
    if (!url) return;
    const { hostname, path, queryParams } = Linking.parse(url);
    console.log(
      `[Deep link] Linked to app with hostname: ${hostname}, path: ${path} and data: ${JSON.stringify(
        queryParams
      )}`
    );
  }, [url]);

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cart">
        {cartCount > 0 && (
          <NativeTabs.Trigger.Badge>{cartCount.toString()}</NativeTabs.Trigger.Badge>
        )}
        <NativeTabs.Trigger.Label>Cart</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="cart.fill" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
