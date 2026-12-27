import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import styles from "./kit.module.css";

export type DataRow = { label: string; values: ReactNode[] };

function Rows({ rows, columns }: { rows: DataRow[]; columns: string[] }) {
  return (
    <tbody>
      {rows.map((row, index) => (
        <tr key={`${row.label}-${index}`}>
          <th scope="row">{row.label}</th>
          {row.values.map((value, column) => (
            <td key={column} data-label={columns[column]}>
              {value}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

/**
 * A real table on a white card. On phones each row becomes a small stack.
 * Rows past `limit` wait behind one button, still in the page's HTML.
 */
export function DataTable({
  first,
  columns,
  rows,
  limit = rows.length,
  inRow = false,
}: {
  first: string;
  columns: string[];
  rows: DataRow[];
  limit?: number;
  inRow?: boolean;
}) {
  // One or two rows are not worth a button.
  const shown = rows.length - limit < 3 ? rows : rows.slice(0, limit);
  const rest = rows.slice(shown.length);
  const head = (
    <thead>
      <tr>
        <th scope="col">{first}</th>
        {columns.map((column) => (
          <th scope="col" key={column}>
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
  return (
    <div className={`${styles.tableCard}${inRow ? ` ${styles.inRow}` : ""}`}>
      <table className={styles.table}>
        {head}
        <Rows rows={shown} columns={columns} />
      </table>
      {rest.length > 0 ? (
        <details className={styles.more}>
          <summary>
            Show {rest.length} more
            <Plus aria-hidden="true" strokeWidth={2.2} />
          </summary>
          <table className={styles.table}>
            {head}
            <Rows rows={rest} columns={columns} />
          </table>
        </details>
      ) : null}
    </div>
  );
}
