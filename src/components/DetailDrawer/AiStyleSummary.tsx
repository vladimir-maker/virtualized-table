import { useState } from "react";
import { useQuotes } from "../../features/quotes/hooks/useQuotes";
import { useTypewriter } from "../../hook/useTypewriter";

import styles from "./DetailDrawer.module.scss";

type AiStyleSummaryProps = {
  productId: number | null;
};

const AiStyleSummary = ({ productId }: AiStyleSummaryProps) => {
  const [start, setStart] = useState<boolean>(false);
  const { data, refetch } = useQuotes(productId);
  const { displayed, isDone } = useTypewriter(data, start);

  const handleGenerate = async () => {
    await refetch();
    setStart(true);
  };

  return (
    <div className={styles.aiSummary}>
      <div
        className={styles.aiContent}
        aria-live="polite"
        aria-busy={start && !isDone}
      >
        {displayed}
        {start && !isDone && <span className={styles.caret} />}
      </div>
      <button
        className={styles.generateButton}
        onClick={handleGenerate}
        disabled={start}
        aria-disabled={start}
      >
        {start && !isDone ? "Generating..." : "Generate Summary"}
      </button>
    </div>
  );
};

export default AiStyleSummary;
