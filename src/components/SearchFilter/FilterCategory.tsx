import styles from "./FilterCategory.module.scss";

import { useCategories } from "../../features/products/hooks/useCategories";

type FilterCategoryProps = {
  category: string;
  onChange: (value: string) => void;
};

const FilterCategory = ({ category, onChange }: FilterCategoryProps) => {
  const { slugs, loading } = useCategories();

  return (
    <div className={styles.selectWrapper}>
      <select
        value={category}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
        className={styles.select}
        aria-label="Filter by category"
      >
        <option value="">Filter by category</option>
        {slugs.map((slug) => (
          <option key={slug} value={slug}>
            {slug}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterCategory;
