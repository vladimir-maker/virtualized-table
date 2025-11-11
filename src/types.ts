export type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  category: string;
  thumbnail?: string;
  description: string;
  tags?: string[];
};

export type ProductListResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type Category = {
  slug: string;
  name: string;
  url: string;
};

export type Quote = {
  id: number;
  quote: string;
  author: string;
};

export type QuotesResponse = {
  quotes: Quote[];
  total: number;
  skip: number;
  limit: number;
};

export type FieldKey = "thumbnail" | "title" | "category" | "price" | "rating";

export type Field = {
  label: string;
  key: FieldKey;
};
