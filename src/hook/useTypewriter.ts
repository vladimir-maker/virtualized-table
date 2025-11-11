import { useEffect, useRef, useState } from "react";
import { PUNCTUATION_REGEX } from "../data/productFields";

export const useTypewriter = (
  text: string | undefined,
  start = false,
  speed = 30
) => {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!start || !text) return;

    indexRef.current = 0;
    setDisplayed("");
    setIsDone(false);

    const interval = () => {
      if (indexRef.current < text.length) {
        const nextChar = text[indexRef.current];
        setDisplayed((prev) => prev + nextChar);

        const delay = PUNCTUATION_REGEX.test(nextChar) ? speed * 2 : speed;
        indexRef.current++;

        timeoutRef.current = setTimeout(interval, delay);
      } else {
        setIsDone(true);
      }
    };

    interval();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setDisplayed("");
    };
  }, [text, speed, start]);

  return { displayed, isDone };
};
