import { Stack } from "expo-router";
import { ErrorBoundary } from "@/providers/ErrorBoundary";
import { QueryProvider } from "@/providers/QueryProvider";
import { StoreProvider } from "@/providers/StoreProvider";
import { AuthSync } from "@/providers/AuthSync";
import { ToastProvider } from "@/shared/ui/ToastProvider";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <StoreProvider>
          <AuthSync>
            <ToastProvider>
              <Stack screenOptions={{ headerShown: false }} />
            </ToastProvider>
          </AuthSync>
        </StoreProvider>
      </QueryProvider>
    </ErrorBoundary>
  );
}
