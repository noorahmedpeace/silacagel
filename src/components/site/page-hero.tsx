import Image from "next/image";
import { Children, isValidElement, type ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { BreadcrumbItem } from "@/lib/seo";
import { SceneAir } from "@/components/ui/scene-air";
import { SplitWords } from "@/components/ui/split-words";
import { HERO_BLUR, HERO_ROUTES } from "@/lib/hero-pictures";
import { airFor, type SceneName } from "@/lib/page-scenes";
import { RouteLines } from "./route-lines";
import styles from "./page-hero.module.css";

function textLength(node: ReactNode): number {
  let total = 0;
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") total += String(child).length;
    else if (isValidElement<{ children?: ReactNode }>(child)) total += textLength(child.props.children);
  });
  return total;
}

// Browsers stop balancing a paragraph past six lines. On a phone that is about
// this many characters; longer leads use "pretty" instead (see the CSS).
const BALANCE_LIMIT = 215;

/**
 * The dark opening screen shared by every page outside the homepage and the
 * products. It runs up behind the glass header (data-nav tells the header to
 * turn its text white). `size="slim"` is for pages people come to read or use.
 *
 * `stage` replaces the picture. `alt` is for a picture that belongs to the
 * page's content (a post's cover) rather than to its mood.
 */
export function PageHero({
  crumbs,
  title,
  lead,
  scene,
  stage,
  alt = "",
  size = "full",
  children,
}: {
  crumbs?: BreadcrumbItem[];
  title: ReactNode;
  lead?: ReactNode;
  scene: SceneName;
  stage?: ReactNode;
  alt?: string;
  size?: "full" | "slim";
  children?: ReactNode;
}) {
  const air = airFor(scene);
  return (
    <section className={`${styles.hero}${size === "slim" ? ` ${styles.slim}` : ""}`} data-nav="dark">
      {stage ?? (
        <div className={`${styles.scene}${scene in HERO_ROUTES ? ` ${styles.map}` : ""}`} aria-hidden={alt ? undefined : true}>
          <Image
            src={`/heroes/${scene}.webp`}
            alt={alt}
            fill
            priority
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={`data:image/webp;base64,${HERO_BLUR[scene]}`}
            sizes="(max-width: 760px) 175vw, 100vw"
          />
          <RouteLines scene={scene} />
          {air ? <SceneAir air={air} className={styles.air} /> : null}
        </div>
      )}
      <div className={styles.inner}>
        <div className={styles.copy}>
          {crumbs ? <Breadcrumbs items={crumbs} className={styles.crumbs} /> : null}
          <h1>{typeof title === "string" ? <SplitWords text={title} styles={styles} /> : title}</h1>
          {lead ? <p className={styles.lead} data-long={textLength(lead) > BALANCE_LIMIT ? "" : undefined}>{lead}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export const heroStyles = styles;
