import { useEffect, useState } from "react";

export const useDebounce = (query: string, delay: number): string => {
  const [debounceQuery, setDebounceQuery] = useState<string>(query);

  useEffect(() => {
    if (!query) {
      setDebounceQuery("");
      return;
    }
    const timeout: ReturnType<typeof setTimeout> = setTimeout(() => {
      setDebounceQuery(query);
    }, delay);
    return () => clearTimeout(timeout);
  }, [query, delay]);
  return debounceQuery;
};
