"use client";

import { useEffect, useRef } from "react";
import type { Air } from "@/lib/page-scenes";

/**
 * The moving layer over an opening picture, and the picture's slight lean
 * towards the pointer. Decoration only: it loads after the page is usable and
 * never starts under reduced motion.
 */
export function SceneAir({ air, className }: { air: Air; className: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = canvas?.parentElement;
    const hero = scene?.parentElement;
    if (!canvas || !scene || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    import("./bead-motion")
      .then(({ startAir }) => startAir(canvas, air))
      .then((end) => {
        if (gone) end();
        else stop = end;
      })
      .catch(() => {});

    const lean = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      scene.style.setProperty("--lean-x", `${(event.clientX / window.innerWidth - 0.5) * -18}px`);
      scene.style.setProperty("--lean-y", `${(event.clientY / window.innerHeight - 0.5) * -12}px`);
    };
    hero.addEventListener("pointermove", lean);
    return () => {
      gone = true;
      stop?.();
      hero.removeEventListener("pointermove", lean);
    };
  }, [air]);

  return <canvas ref={canvasRef} className={className} />;
}
