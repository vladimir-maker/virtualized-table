import styles from "./ErrorState.module.scss";

interface ErrorStateProps {
  message?: string;
}

const ErrorState = ({ message = "Something went wrong." }: ErrorStateProps) => {
  return (
    <div className={styles.errorWrapper} role="alert">
      <p className={styles.errorMessage}>{message}</p>
    </div>
  );
};

export default ErrorState;
