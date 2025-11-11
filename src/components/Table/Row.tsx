import type { Field, Product } from "../../types";
import { type RowComponentProps } from "react-window";
import styles from "./Row.module.scss";
import Loader from "../common/Loader/Loader";
import ThumbnailCell from "./ThumbnailCell";

type RowProps = {
  fields: Field[];
  data: Product[];
  isFetchingNextPage: boolean;
  onRowClick: (value: number) => void;
};

const Row = ({
  index,
  style,
  data,
  fields,
  isFetchingNextPage,
  onRowClick,
}: RowComponentProps<RowProps>) => {
  if (isFetchingNextPage && index === data.length) {
    return (
      <div style={{ ...style }}>
        <Loader height={40} />
      </div>
    );
  }

  const product = data[index];
  if (!product) {
    return <div style={style} />;
  }
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onRowClick(product.id);
    }
  };
  return (
    <div
      role="row"
      tabIndex={0}
      className={styles.row}
      style={style}
      onClick={() => onRowClick(product.id)}
      onKeyDown={handleKeyDown}
    >
      {fields.map((field: Field) => (
        <div key={field.key} role="cell" className={styles.cell}>
          {field.key === "thumbnail" ? (
            <ThumbnailCell src={product.thumbnail} alt={product.title} />
          ) : (
            product[field.key]
          )}
        </div>
      ))}
    </div>
  );
};

export default Row;
