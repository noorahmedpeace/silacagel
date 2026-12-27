import { SplitWords as SharedSplitWords } from "@/components/ui/split-words";
import styles from "./home.module.css";

/** The shared split heading, in the homepage's own styles. */
export function SplitWords(props: { text: string; water?: boolean }) {
  return <SharedSplitWords {...props} styles={styles} />;
}
