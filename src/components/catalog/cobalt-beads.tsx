import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { cobaltPoints } from "@/components/cobalt-free-band";
import { SplitWords } from "@/components/ui/split-words";
import base from "./base.module.css";
import styles from "./hub.module.css";

const BEADS = ["orange", "white", "blue"];

/** The cobalt-free statement with a picture of each bead. The wording lives in
 *  cobalt-free-band.tsx, next to the note on what may and may not be claimed. */
export function CobaltBeads() {
  return (
    <section className={styles.cobalt}>
      <div className={base.wrap}>
        <h2 data-reveal>
          <SplitWords text="Cobalt-free desiccants, without the guesswork." styles={base} />
        </h2>
        <p className={base.lead}>
          EU and cobalt-sensitive buyers should not have to interrogate a supplier about cobalt chloride. Across our
          range the default is cobalt-free, and where blue cobalt gel is involved, we say so up front.
        </p>
        <ul>
          {cobaltPoints.map((point, index) => (
            <li key={point.title}>
              <div className={styles.beads} data-reveal style={{ "--i": index } as CSSProperties}>
                <Image
                  src={`/products/beads-${BEADS[index]}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1023px) 60vw, 660px"
                />
              </div>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          Composition statement, SDS and COA supplied on request.{" "}
          <Link href="/blog/cobalt-free-orange-vs-blue-indicating-silica-gel-safety">
            Orange vs blue: the REACH question
          </Link>
        </p>
      </div>
    </section>
  );
}
