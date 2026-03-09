import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/store/auth-store";
import { setAuthHeader } from "@/core/graphql/client";

/**
 * Syncs the GraphQL client Authorization header with the auth store.
 * On mount and whenever accessToken changes (including after persist rehydration), sets the header.
 * On logout (accessToken null), clears the header.
 */
export function AuthSync({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    setAuthHeader(useAuthStore.getState().accessToken ?? null);
    const unsub = useAuthStore.subscribe((state) => {
      setAuthHeader(state.accessToken ?? null);
    });
    return () => unsub();
  }, []);

  return <>{children}</>;
}
