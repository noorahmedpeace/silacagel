"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./site-footer.module.css";

/** Keyed by page, so every page pours its own heap from the start. */
export function FooterPour() {
  return <Pour key={usePathname()} />;
}

function Pour() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sachetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sachet = sachetRef.current;
    const root = sceneRef.current?.parentElement;
    const wide = root?.querySelector("[data-floor=wide]");
    const narrow = root?.querySelector("[data-floor=narrow]");
    if (!canvas || !sachet || !root || !wide || !narrow) return;
    delete root.dataset.pour;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop: (() => void) | undefined;
    let gone = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("./ui/bead-motion")
          .then(({ startPour }) => (gone ? undefined : startPour(root, canvas, sachet, { wide, narrow }, calm)))
          .then((end) => {
            if (gone) end?.();
            else stop = end;
          })
          // Without the script the footer is simply a dark field with the sachet.
          .catch(() => {});
      },
      { rootMargin: calm ? "600px 0px" : "0px 0px -40% 0px" },
    );
    observer.observe(canvas);
    return () => {
      gone = true;
      observer.disconnect();
      stop?.();
    };
  }, []);

  return (
    <div className={styles.scene} ref={sceneRef} aria-hidden="true">
      <canvas className={styles.beads} ref={canvasRef} />
      <div className={styles.sachet} ref={sachetRef}>
        <Image src="/home/sizes/5.webp" alt="" width={616} height={1080} sizes="300px" />
      </div>
    </div>
  );
}
