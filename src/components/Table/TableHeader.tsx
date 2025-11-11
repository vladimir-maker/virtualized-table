import type { Field } from "../../types";
import styles from "./TableHeader.module.scss";
type TableHeaderProps = {
  fields: Field[];
};

const TableHeader = ({ fields }: TableHeaderProps) => {
  return (
    <div role="row" className={styles.headerRow}>
      {fields.map((field) => (
        <div key={field.key} role="columnheader" className={styles.cell}>
          {field.label}
        </div>
      ))}
      <div className={styles.sidebarGap} aria-hidden="true"></div>
    </div>
  );
};
export default TableHeader;
