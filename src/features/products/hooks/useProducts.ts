import { useInfiniteQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
} from "../../../api/products";
import type { ProductListResponse } from "../../../types";
import { PAGE_LIMIT } from "../../../data/productFields";

type UseProductsParams = {
  q: string;
  category: string;
  page: number;
};

export function useProducts({ q, category, page }: UseProductsParams) {
  return useInfiniteQuery<ProductListResponse, Error>({
    queryKey: ["products", { q, category }],
    queryFn: async ({ pageParam }) => {
      const skip = pageParam as number;
      if (q) return await searchProducts(q, PAGE_LIMIT, skip);
      if (category)
        return await getProductsByCategory(category, PAGE_LIMIT, skip);
      return await getProducts(PAGE_LIMIT, skip);
    },
    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * PAGE_LIMIT;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
    initialPageParam: page,
    staleTime: 1000 * 60 * 5,
  });
}
