import Image from "next/image";
import kit from "@/components/site/kit.module.css";
import { Section } from "@/components/site/sections";

export type ShowcaseImage = { src: string; alt: string; caption: string };

type MachineShowcaseProps = {
  heading: string;
  intro: string;
  /** Optional line video (mp4 in /public). Rendered as the large feature. */
  video?: string;
  /** Poster/feature image shown before the video plays, or as the feature
   *  when no video is supplied. */
  feature: ShowcaseImage;
  /** Supporting images shown in the gallery grid below the feature. */
  gallery: ShowcaseImage[];
  /** Honest facts under the gallery (capacity/accuracy/etc.). */
  stats?: { label: string; value: string }[];
};

/** The packing line: a film or a picture, two or three more views, and its figures. */
export function MachineShowcase({ heading, intro, video, feature, gallery, stats }: MachineShowcaseProps) {
  return (
    <Section tone="white" title={heading} intro={intro}>
      <figure className={kit.machine}>
        {video ? (
          <video controls playsInline preload="metadata" poster={feature.src} aria-label={feature.alt}>
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          <Image src={feature.src} alt={feature.alt} width={1400} height={788} sizes="(max-width: 1400px) 100vw, 1320px" />
        )}
        <figcaption className={kit.caption}>{feature.caption}</figcaption>
      </figure>

      <ul className={kit.machineViews} data-count={gallery.length}>
        {gallery.map((img) => (
          <li key={img.src}>
            <figure>
              <span className={kit.pictureFrame}>
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </span>
              <figcaption className={kit.caption}>{img.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {stats?.length ? (
        <dl className={kit.figures}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </Section>
  );
}
