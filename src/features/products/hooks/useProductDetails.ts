import { useQuery } from "@tanstack/react-query";
import { getProductDetail } from "../../../api/products";
import type { Product } from "../../../types";

export const useProductDetail = (id: number | null) => {
  return useQuery<Product, Error>({
    queryKey: ["product", id],
    queryFn: async () => await getProductDetail(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};
