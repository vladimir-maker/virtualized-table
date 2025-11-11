import type { Field } from "../types";

export const productFields: Field[] = [
  { label: "Thumbnail", key: "thumbnail" },
  { label: "Title", key: "title" },
  { label: "Category", key: "category" },
  { label: "Price", key: "price" },
  { label: "Rating", key: "rating" },
];

export const ROW_HEIGHT: number = 50;
export const PAGE_LIMIT: number = 10;
export const PUNCTUATION_REGEX: RegExp = /[.,!?]/;
