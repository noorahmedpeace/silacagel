import { HERO_ROUTES } from "@/lib/hero-pictures";
import styles from "./page-hero.module.css";

/**
 * The way from Karachi, drawn over a globe or map picture. The viewBox is the
 * picture's own size and it is cropped the same way, so the ends stay on their
 * ports at every screen width.
 */
export function RouteLines({ scene }: { scene: string }) {
  const route = HERO_ROUTES[scene];
  if (!route) return null;
  return (
    <svg className={styles.routes} viewBox="0 0 1920 940" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      {route.to.map(({ path, at }, index) => (
        <g key={path} style={{ "--n": index } as React.CSSProperties}>
          <path className={styles.routeGlow} d={path} pathLength={1} />
          <path className={styles.route} d={path} pathLength={1} />
          <circle className={styles.port} cx={at[0]} cy={at[1]} r={9} />
          <circle className={styles.parcel} r={8} style={{ offsetPath: `path("${path}")` }} />
        </g>
      ))}
      <circle className={styles.homePort} cx={route.from[0]} cy={route.from[1]} r={13} />
      {(["labels", "phoneLabels"] as const).map((set) => (
        <g key={set} className={styles[set]}>
          {route[set].map(({ text, x, y, anchor }) => (
            <text key={text} x={x} y={y} textAnchor={anchor}>
              {text}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
