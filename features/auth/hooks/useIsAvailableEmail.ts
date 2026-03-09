import { useQuery } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import {
  IS_AVAILABLE_QUERY,
  type IsAvailableResponse,
  type IsAvailableVariables,
} from "@/features/auth/services/userQueries";

const IS_AVAILABLE_QUERY_KEY = ["isAvailableEmail"] as const;

function isValidEmail(value: string): boolean {
  // Simple email pattern to avoid calling the API for obviously invalid values.
  return /.+@.+\..+/.test(value);
}

export function useIsAvailableEmail(email: string) {
  const trimmed = email.trim();

  return useQuery({
    queryKey: [...IS_AVAILABLE_QUERY_KEY, trimmed],
    queryFn: () =>
      graphqlFetcher<IsAvailableResponse>(IS_AVAILABLE_QUERY, {
        email: trimmed,
      } as IsAvailableVariables),
    enabled: trimmed.length > 0 && isValidEmail(trimmed),
  });
}
