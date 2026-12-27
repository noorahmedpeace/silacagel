import { Fragment, type CSSProperties } from "react";

type WordStyles = { readonly [className: string]: string };

// Words that take on water in a headline: the text itself shows the subject.
const WATER_WORDS = new Set(["sweat", "dry", "damage"]);

/**
 * A heading split into words so each can rise into place. The spaces stay real
 * text, so the heading reads as one sentence to search engines, copy and paste,
 * and screen readers, and it is complete before any script runs.
 * `styles` is the calling page's CSS module (word, wordInner and, for water, wet).
 */
export function SplitWords({ text, styles, water = false }: { text: string; styles: WordStyles; water?: boolean }) {
  const words = text.split(" ");
  const piecesOf = (word: string, index: number) => {
    const wet = water && WATER_WORDS.has(word.toLowerCase().replace(/[^a-z]/g, ""));
    return (
      <>
        {/* A hyphenated word is two pieces, so a narrow line breaks after the hyphen and carries on. */}
        {word.split(/(?<=-)/).map((piece) => (
          <span className={styles.word} key={piece}>
            <span
              className={`${styles.wordInner}${wet ? ` ${styles.wet}` : ""}`}
              data-wet={wet ? "" : undefined}
              style={{ "--i": index } as CSSProperties}
            >
              {piece}
            </span>
          </span>
        ))}
      </>
    );
  };
  // "silica gel" is one name: it moves to the next line together.
  const opensName = (index: number) =>
    words[index]?.toLowerCase() === "silica" && /^gel\b/i.test(words[index + 1] ?? "");
  return words.map((word, index) => {
    if (opensName(index - 1)) return null;
    return (
      <Fragment key={`${word}-${index}`}>
        {index > 0 ? " " : null}
        {opensName(index) ? (
          <span style={{ whiteSpace: "nowrap" }}>
            {piecesOf(word, index)} {piecesOf(words[index + 1], index + 1)}
          </span>
        ) : (
          piecesOf(word, index)
        )}
      </Fragment>
    );
  });
}
