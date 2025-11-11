import type { Category, Product, ProductListResponse } from "../types";
import api from "./axios";

export const getProducts = (
  limit: number = 10,
  skip: number = 0
): Promise<ProductListResponse> =>
  api.get(`products?limit=${limit}&skip=${skip}`);

export const searchProducts = (
  query: string,
  limit: number = 10,
  skip: number = 0
): Promise<ProductListResponse> =>
  api.get(`products/search?q=${query}&limit=${limit}&skip=${skip}`);

export const getCategories = (): Promise<Category[]> =>
  api.get(`products/categories`);

export const getProductsByCategory = (
  category: string,
  limit: number = 10,
  skip: number = 0
): Promise<ProductListResponse> =>
  api.get(`products/category/${category}?limit=${limit}&skip=${skip}`);

export const getProductDetail = (id: number): Promise<Product> =>
  api.get(`products/${id}`);
