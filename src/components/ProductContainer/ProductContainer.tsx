import { useEffect, useState } from "react";
import styles from "./ProductContainer.module.scss";
import ProductTable from "../Table/ProductTable";

import SearchInput from "../SearchFilter/SearchInput";
import FilterCategory from "../SearchFilter/FilterCategory";
import { PAGE_LIMIT } from "../../data/productFields";

const ProductContainer = () => {
  const searchParams = new URLSearchParams(window.location.search);
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const categoryFromPath = pathParts.includes("category")
    ? pathParts[pathParts.length - 1]
    : "";

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(categoryFromPath);
  const [skip, setSkip] = useState(Number(searchParams.get("skip")) || 0);

  useEffect(() => {
    let path = "/products";

    if (category) path += `/category/${category}`;
    else if (query) path += `/search`;

    const searchParams = new URLSearchParams();
    if (query) searchParams.set("q", query);
    searchParams.set("limit", String(PAGE_LIMIT));
    searchParams.set("skip", String(skip));

    const newUrl = `${path}?${searchParams.toString()}`;
    window.history.replaceState(null, "", newUrl);
  }, [query, category, skip]);

  const handleQueryChange = (val: string) => {
    setSkip(0);
    setQuery(val);
    if (val) setCategory("");
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setSkip(0);
    if (val) setQuery("");
  };

  return (
    <div className={styles.productContainer}>
      <div className={styles.filters}>
        <SearchInput value={query} onChange={handleQueryChange} />
        <FilterCategory category={category} onChange={handleCategoryChange} />
      </div>
      <ProductTable
        query={query}
        category={category}
        skip={skip}
        onSkipChange={setSkip}
      />
    </div>
  );
};

export default ProductContainer;
