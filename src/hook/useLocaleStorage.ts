import { useState } from "react";

export const useLocalStorage = <T>(key: string) => {
  const [storedValue, setStoredValue] = useState<T | undefined>(() => {
    if (!key) return undefined;
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : undefined;
  });

  const setValue = (value: T) => {
    if (!key) return;
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  };
  return [storedValue, setValue] as const;
};
