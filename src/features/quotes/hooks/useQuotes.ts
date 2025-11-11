import { useQuery } from "@tanstack/react-query";
import { getQuotes } from "../../../api/quotes";
import { useLocalStorage } from "../../../hook/useLocaleStorage";

export const useQuotes = (productId: number | null) => {
  const [storedQuotes, setStoredQuotes] = useLocalStorage<string>(
    productId?.toString() ?? ""
  );

  return useQuery<string, Error>({
    queryKey: ["quotes", productId],
    queryFn: async () => {
      if (storedQuotes) return storedQuotes;

      const response = await getQuotes();
      const merged = response.quotes.map((q) => q.quote).join(" ");
      setStoredQuotes(merged);

      return merged;
    },
    enabled: false,
    staleTime: 1000 * 60 * 60,
  });
};
