import { useQuery } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import {
  PRODUCT_BY_ID_QUERY,
  type ProductByIdResponse,
} from "@/features/products/services/productQueries";

const PRODUCT_QUERY_KEY = ["product"] as const;

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: [...PRODUCT_QUERY_KEY, id],
    queryFn: () =>
      graphqlFetcher<ProductByIdResponse>(PRODUCT_BY_ID_QUERY, { id: id ?? "" }),
    enabled: typeof id === "string" && id.length > 0,
  });
}
