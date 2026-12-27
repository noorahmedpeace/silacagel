import Image from "next/image";
import { SceneAir } from "@/components/ui/scene-air";
import styles from "./page-hero.module.css";

/** Opening picture for a single-size page: the weight, as big as it goes, with
 *  the sachet standing in front of it. Only for the sizes named here. */
const SACHET: Record<string, { weight: string; file: string; ratio: number; tall: string }> = {
  "1g-silica-gel-sachets": { weight: "1 g", file: "1", ratio: 518 / 1080, tall: "52%" },
  "2g-silica-gel-sachets": { weight: "2 g", file: "2", ratio: 448 / 1080, tall: "60%" },
  "5g-silica-gel-sachets": { weight: "5 g", file: "5", ratio: 616 / 1080, tall: "68%" },
  "10g-silica-gel-sachets": { weight: "10 g", file: "4", ratio: 659 / 1080, tall: "73%" },
};

export const hasSizeStage = (slug: string) => slug in SACHET;

export function SizeStage({ slug }: { slug: string }) {
  const { weight, file, ratio, tall } = SACHET[slug];
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={styles.weight} data-long={weight.length > 3 || undefined}>
        {weight}
      </span>
      <span className={styles.sachet} style={{ aspectRatio: ratio, "--tall": tall } as React.CSSProperties}>
        <Image src={`/home/sizes/${file}.webp`} alt="" fill priority fetchPriority="high" sizes="(max-width: 760px) 40vw, 24vw" />
      </span>
      <SceneAir air="beads" className={styles.air} />
    </div>
  );
}
