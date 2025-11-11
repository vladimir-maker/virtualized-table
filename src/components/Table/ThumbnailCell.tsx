import { useState } from "react";
import styles from "./Row.module.scss";

type ThumbnailCellProps = {
  src: string | undefined;
  alt: string | undefined;
};

const ThumbnailCell = ({ src, alt }: ThumbnailCellProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.cell}>
      {!loaded && <div className={styles.thumbnailPlaceholder} />}

      <img
        src={src}
        alt={alt}
        className={`${styles.thumbnail} ${loaded ? styles.loaded : ""}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export default ThumbnailCell;
