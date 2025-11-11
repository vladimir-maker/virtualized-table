import styles from "./Loader.module.scss";

type LoaderProps = {
  height?: number | string;
};

const Loader = ({ height = "100%" }: LoaderProps) => (
  <div
    className={styles.loaderContainer}
    style={{ height }}
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
    <div className={styles.spinner}></div>
    <span className="sr-only">Loading...</span>
  </div>
);

export default Loader;
