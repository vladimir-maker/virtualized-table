import { FaSearch } from "react-icons/fa";
import styles from "./SearchInput.module.scss";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const SearchInput = ({ value, onChange }: SearchInputProps) => {
  return (
    <div className={styles.searchWrapper}>
      <div className={styles.inputWrapper}>
        <input
          id="search"
          type="text"
          aria-label="Search products"
          placeholder="Search products..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.input}
          autoComplete="off"
        />
        <FaSearch className={styles.icon} aria-hidden="true" />
      </div>
    </div>
  );
};
export default SearchInput;
