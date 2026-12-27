"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import styles from "./detail.module.css";

/**
 * One closed row: a heading with its short answer, and the detail behind it.
 * `packing` marks the rows that switch the page's picture to the packed product.
 */
export function DetailRow({ title, answer, id, packing = false, children }: { title: string; answer: ReactNode; id?: string; packing?: boolean; children: ReactNode }) {
  return (
    <details className={styles.row} id={id} data-packing={packing ? "" : undefined}>
      <summary>
        <span>
          <h2>{title}</h2>
          <small>{answer}</small>
        </span>
        <Plus aria-hidden="true" strokeWidth={2.2} />
      </summary>
      <div className={styles.rowBody}>{children}</div>
    </details>
  );
}

/** The rows as a set, with one control to open or close all of them. The rows
 *  are native <details>, so their text is in the page and works without script. */
export function DetailRows({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rows = [...root.querySelectorAll<HTMLDetailsElement>(`:scope > details`)];
    const sync = () => {
      setAllOpen(rows.every((row) => row.open));
      const split = root.closest<HTMLElement>("[data-split]");
      split?.toggleAttribute("data-show-packing", rows.some((row) => row.open && row.dataset.packing !== undefined));
    };
    const openForPrint = () => rows.forEach((row) => (row.open = true));
    // A link to a closed row opens it.
    const openFromHash = () => {
      const row = rows.find((item) => item.id && `#${item.id}` === window.location.hash);
      if (row) row.open = true;
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    // "toggle" does not bubble, so it is caught on the way down.
    root.addEventListener("toggle", sync, true);
    window.addEventListener("beforeprint", openForPrint);
    return () => {
      root.removeEventListener("toggle", sync, true);
      window.removeEventListener("beforeprint", openForPrint);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const toggleAll = () => {
    rootRef.current?.querySelectorAll<HTMLDetailsElement>(":scope > details").forEach((row) => (row.open = !allOpen));
  };

  return (
    <div className={styles.rows} ref={rootRef}>
      <button type="button" className={styles.openAll} onClick={toggleAll}>
        {allOpen ? "Close all" : "Open all"}
      </button>
      {children}
    </div>
  );
}
