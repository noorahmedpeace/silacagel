import type { CSSProperties } from "react";
import Image from "next/image";
import { customerReferences } from "@/lib/customer-references";
import { customerMarks, type CustomerMark } from "./customer-marks";
import styles from "./home.module.css";

function Mark({ mark, decorative = false }: { mark: CustomerMark; decorative?: boolean }) {
  return (
    <>
      {mark.logo ? (
        <Image
          src={mark.logo}
          alt={mark.label || decorative ? "" : mark.name}
          width={mark.width}
          height={mark.height}
          unoptimized
          style={{ "--show": `${mark.show}px` } as CSSProperties}
        />
      ) : null}
      {mark.label ? <b>{mark.label}</b> : null}
    </>
  );
}

/** One slow strip of customer marks. The second copy only closes the loop, so
 *  it carries no links and is hidden from assistive technology. */
export function CustomerStrip() {
  return (
    <div className={styles.marquee}>
      <div className={styles.marqueeTrack}>
        <div>
          {customerMarks.map((mark) => {
            const href = customerReferences.find((customer) => customer.name === mark.name)?.href;
            return href ? (
              <a key={mark.name} href={href} target="_blank" rel="noopener noreferrer">
                <Mark mark={mark} />
              </a>
            ) : (
              <span key={mark.name}>
                <Mark mark={mark} />
              </span>
            );
          })}
        </div>
        <div aria-hidden="true">
          {customerMarks.map((mark) => (
            <span key={mark.name}>
              <Mark mark={mark} decorative />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
