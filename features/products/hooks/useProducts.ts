import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { graphqlFetcher } from "@/core/graphql/fetcher";
import {
  PRODUCTS_LIST_QUERY,
  type ProductsListResponse,
  type Product,
} from "@/features/products/services/productQueries";

const PRODUCTS_QUERY_KEY = ["products"] as const;
const PAGE_SIZE = 20;

type UseProductsParams = {
  limit?: number;
  offset?: number;
};

export function useProducts(params?: UseProductsParams) {
  const limit = params?.limit ?? PAGE_SIZE;
  const offset = params?.offset ?? 0;

  return useQuery({
    queryKey: [...PRODUCTS_QUERY_KEY, limit, offset],
    queryFn: () =>
      graphqlFetcher<ProductsListResponse>(PRODUCTS_LIST_QUERY, { limit, offset }),
  });
}

type UseInfiniteProductsParams = {
  pageSize?: number;
};

export function useInfiniteProducts(params?: UseInfiniteProductsParams) {
  const pageSize = params?.pageSize ?? PAGE_SIZE;

  return useInfiniteQuery({
    queryKey: [...PRODUCTS_QUERY_KEY, "infinite", pageSize],
    queryFn: ({ pageParam }) =>
      graphqlFetcher<ProductsListResponse>(PRODUCTS_LIST_QUERY, {
        limit: pageSize,
        offset: pageParam as number,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const fetched = allPages.length * pageSize;
      if (lastPage.products.length < pageSize) return undefined;
      return fetched;
    },
  });
}

/** Flatten all pages into a single list of products. */
export function flattenInfiniteProducts(
  data: { pages: Array<{ products: Product[] }> } | undefined,
): Product[] {
  if (!data?.pages) return [];
  return data.pages.flatMap((p) => p.products);
}
