import { useQuery } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import {
  CATEGORIES_LIST_QUERY,
  type CategoriesListResponse,
} from "@/features/products/services/categoryQueries";

const CATEGORIES_QUERY_KEY = ["categories"] as const;

/**
 * Fetches the list of categories from the GraphQL API.
 * Uses the same endpoint as products (Platzi Fake Store / EscuelaJS).
 * @see https://fakeapi.platzi.com/en/gql/categories/
 */
export function useCategories() {
  return useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: () =>
      graphqlFetcher<CategoriesListResponse>(CATEGORIES_LIST_QUERY),
  });
}
