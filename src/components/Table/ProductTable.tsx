import { List } from "react-window";
import { useProducts } from "../../features/products/hooks/useProducts";
import {
  PAGE_LIMIT,
  productFields,
  ROW_HEIGHT,
} from "../../data/productFields";
import Row from "./Row";
import TableHeader from "./TableHeader";
import styles from "./ProductTable.module.scss";
import type { Product } from "../../types";
import { useDebounce } from "../../hook/useDebounce";
import Loader from "../common/Loader/Loader";
import EmptyState from "../common/EmptyState/EmptyState";
import { useState } from "react";
import DetailDrawer from "../DetailDrawer/DetailDrawer";

type ProductTableProps = {
  query: string;
  category: string;
  skip: number;
  onSkipChange: React.Dispatch<React.SetStateAction<number>>;
};

const ProductTable = ({
  query,
  category,
  skip,
  onSkipChange,
}: ProductTableProps) => {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const debouncedQuery = useDebounce(query, 300);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useProducts({
      q: debouncedQuery,
      category,
      page: skip,
    });

  const products: Product[] =
    data?.pages.flatMap((page) => page.products) || [];

  const handleRowsRendered = ({ stopIndex }: { stopIndex: number }) => {
    if (
      hasNextPage &&
      !isFetchingNextPage &&
      stopIndex >= products.length - 1
    ) {
      onSkipChange((prev) => prev + PAGE_LIMIT);
      fetchNextPage();
    }
  };
  const handleRowClick = (id: number) => {
    setSelectedProductId(id);
  };

  const handleCloseDrawer = () => {
    setSelectedProductId(null);
  };

  return (
    <div
      role="table"
      className={styles.tableContainer}
      aria-label="Products list"
    >
      {selectedProductId && (
        <DetailDrawer
          productId={selectedProductId}
          onClose={handleCloseDrawer}
        />
      )}
      <TableHeader fields={productFields} />

      <div className={styles.bodyContainer} aria-live="polite">
        {products.length === 0 && isLoading ? (
          <Loader />
        ) : products.length === 0 ? (
          <EmptyState message={`No products found for "${debouncedQuery}"`} />
        ) : (
          <List
            rowComponent={Row}
            rowCount={products.length + (hasNextPage ? 1 : 0)}
            rowHeight={ROW_HEIGHT}
            rowProps={{
              fields: productFields,
              data: products,
              isFetchingNextPage,
              onRowClick: handleRowClick,
            }}
            onRowsRendered={handleRowsRendered}
          />
        )}
      </div>
    </div>
  );
};

export default ProductTable;
