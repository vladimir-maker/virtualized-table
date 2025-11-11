import { FaTimes } from "react-icons/fa";
import styles from "./DetailDrawer.module.scss";
import { useProductDetail } from "../../features/products/hooks/useProductDetails";
import Loader from "../common/Loader/Loader";
import EmptyState from "../common/EmptyState/EmptyState";
import ErrorState from "../common/ErrorState/ErrorState";
import AiStyleSummary from "./AiStyleSummary";
import { useEffect, useRef } from "react";

interface DetailDrawerProps {
  onClose: () => void;
  productId: number | null;
}

const DetailDrawer = ({ onClose, productId }: DetailDrawerProps) => {
  const { data, isLoading, error } = useProductDetail(productId);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  return (
    <div
      className={styles.drawerWrapper}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-details-title"
      aria-describedby="product-details-description"
    >
      <div
        className={styles.overlay}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div className={styles.drawer}>
        <button
          ref={closeButtonRef}
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close product details"
        >
          <FaTimes aria-hidden="true" />
        </button>

        {isLoading ? (
          <div className={styles.loaderWrapper}>
            <Loader />
          </div>
        ) : error ? (
          <ErrorState message={error?.message ?? "Error loading product."} />
        ) : data ? (
          <>
            <h2 id="product-details-title" className={styles.title}>
              {data.title}
            </h2>
            <p id="product-details-description" className={styles.description}>
              {data.description}
            </p>
            <p className={styles.productInfo}>Price: ${data.price}</p>
            <p className={styles.productInfo}>Rating: {data.rating}/5</p>
            <p className={styles.productInfo}>
              Tags:{" "}
              {data.tags && data.tags.length > 0
                ? data.tags.join(", ")
                : "No tags"}
            </p>

            <AiStyleSummary productId={productId} />
          </>
        ) : (
          <EmptyState message="No details for this product." />
        )}
      </div>
    </div>
  );
};

export default DetailDrawer;
