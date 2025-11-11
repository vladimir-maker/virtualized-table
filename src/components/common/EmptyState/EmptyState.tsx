import styles from "./EmptyState.module.scss";

type EmptyStateProps = {
  message: string;
};

const EmptyState = ({ message }: EmptyStateProps) => {
  return (
    <div className={styles.emptyState} role="alert">
      {message}
    </div>
  );
};

export default EmptyState;
