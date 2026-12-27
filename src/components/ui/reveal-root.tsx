"use client";

import { useEffect, useRef, type ReactNode } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3.2);

function countTo(element: HTMLElement) {
  const text = element.firstChild;
  const final = element.dataset.count;
  if (!final || !(text instanceof Text)) return;
  const target = parseInt(final, 10);
  const suffix = final.replace(/^\d+/, "");
  // A founding year runs back from today; totals count up from zero.
  const from = suffix === "" ? new Date().getFullYear() : 0;
  const startedAt = performance.now();
  element.style.minWidth = `${element.offsetWidth}px`;
  const step = (now: number) => {
    const t = Math.min(1, (now - startedAt) / 1600);
    text.data = `${Math.round(from + (target - from) * easeOut(t))}${suffix}`;
    if (t < 1 && element.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Pictures, cards and rows below the opening screen, numbered within their list. */
function markBlocks(root: HTMLElement) {
  const found = root.querySelectorAll<HTMLElement>("main section :is(figure, li, details, table, form, aside, dl)");
  for (const element of found) {
    if (element.closest("[data-nav]") || element.parentElement?.closest("[data-rise], nav, form")) continue;
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    const order = [...(element.parentElement?.children ?? [])].indexOf(element);
    element.style.setProperty("--n", String(Math.min(order, 7) % 4));
    element.dataset.rise = element.tagName === "FIGURE" ? "picture" : "";
  }
}

/**
 * Page root. Sections are server-rendered and fully visible; this only marks
 * what is still below the fold, so it can settle in as it arrives.
 * Without script, or under reduced motion, nothing is ever hidden.
 */
export function RevealRoot({
  className,
  blocks = false,
  children,
}: {
  className: string;
  /** Also bring in pictures, cards and rows, one after the other. */
  blocks?: boolean;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (blocks) markBlocks(root);
    const targets = [...root.querySelectorAll<HTMLElement>("[data-reveal], [data-rise]")];
    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) target.dataset.seen = "";
    }
    root.dataset.live = "";

    const show = (target: HTMLElement) => {
      if (target.dataset.seen !== undefined) return;
      target.dataset.seen = "";
      if (target.dataset.count) countTo(target);
      target.querySelectorAll<HTMLElement>("[data-count]").forEach(countTo);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal what a jump link or End key skipped past.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    const showAll = () => targets.forEach((target) => (target.dataset.seen = ""));
    window.addEventListener("beforeprint", showAll);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", showAll);
    };
  }, [blocks]);

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  );
}
