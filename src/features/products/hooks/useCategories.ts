import { useEffect, useState } from "react";
import type { Category } from "../../../types";
import { getCategories } from "../../../api/products";

export const useCategories = () => {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data: Category[] = await getCategories();
        setSlugs(data.map((cat) => cat.slug));
      } catch {
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return { slugs, loading, error };
};
