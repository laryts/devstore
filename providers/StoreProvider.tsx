import { type ReactNode } from "react";

export type StoreProviderProps = {
  children: ReactNode;
};

/**
 * Placeholder for future global client-state providers (e.g. theme, session).
 * Cart and auth use Zustand directly and do not require this provider; it keeps
 * the root layout ready to add more providers without changing structure.
 */
export function StoreProvider({ children }: StoreProviderProps) {
  return <>{children}</>;
}
