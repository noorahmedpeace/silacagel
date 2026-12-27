import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import base from "@/components/catalog/base.module.css";
import { RevealRoot } from "@/components/ui/reveal-root";
import { SplitWords } from "@/components/ui/split-words";
import kit from "./kit.module.css";

/** Columns that leave no hole at the end of a short set: 2, 4 and 8 go in pairs. */
function columns(count: number) {
  return { "--cols": count === 1 ? 1 : count === 2 || count === 4 || count === 8 ? 2 : 3 } as CSSProperties;
}

/** The same for pictures, where four fit in a row. A lead picture has its own row. */
function pictureColumns(count: number) {
  return { "--cols": count % 3 === 0 ? 3 : count % 4 === 0 ? 4 : count === 2 ? 2 : 3 } as CSSProperties;
}

/** Page root: tokens, type and the settle-in motion. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <RevealRoot className={base.shell} blocks>
      <main>{children}</main>
    </RevealRoot>
  );
}

export function Heading({ text, id }: { text: string; id?: string }) {
  return (
    <h2 id={id} data-reveal>
      <SplitWords text={text} styles={base} />
    </h2>
  );
}

export function Section({
  title,
  intro,
  tone,
  id,
  children,
}: {
  title?: string;
  intro?: ReactNode;
  tone?: "white" | "tint";
  id?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`${kit.section}${tone ? ` ${kit[tone]}` : ""}`} id={id} aria-label={title}>
      <div className={base.wrap}>
        {title ? (
          <div className={kit.head}>
            <Heading text={title} />
            {intro ? <p className={base.lead}>{intro}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** The page's own photo beside a heading and whatever follows it. */
export function PhotoSplit({
  image,
  title,
  intro,
  tone,
  aspect,
  children,
}: {
  image: { src: string; alt: string; title?: string; caption?: string };
  title: string;
  intro?: ReactNode;
  tone?: "white" | "tint";
  aspect?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`${kit.section}${tone ? ` ${kit[tone]}` : ""}`}>
      <div className={`${base.wrap} ${kit.split}`}>
        <figure>
          <div className={kit.photo} style={aspect ? { aspectRatio: aspect } : undefined}>
            <Image src={image.src} alt={image.alt} title={image.title} fill sizes="(max-width: 1023px) 100vw, 50vw" />
          </div>
          {image.caption ? <figcaption className={kit.caption}>{image.caption}</figcaption> : null}
        </figure>
        <div>
          <Heading text={title} />
          {intro ? <p className={base.lead}>{intro}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export type Point = { title: string; text?: ReactNode; items?: string[] };

function PointBody({ point }: { point: Point }) {
  return (
    <>
      <h3>{point.title}</h3>
      {point.text ? <p>{point.text}</p> : null}
      {point.items ? (
        <ul className={kit.bullets}>
          {point.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

/** Titled points without boxes: one column beside a photo, two on their own. */
export function Points({ points, wide = false }: { points: Point[]; wide?: boolean }) {
  return (
    <ul className={wide ? kit.pointsWide : kit.points} style={wide ? columns(points.length) : undefined}>
      {points.map((point) => (
        <li key={point.title}>
          <PointBody point={point} />
        </li>
      ))}
    </ul>
  );
}

/** The same points on plain white cards. */
export function Cards({ points }: { points: Point[] }) {
  return (
    <ul className={kit.cards} style={columns(points.length)}>
      {points.map((point) => (
        <li className={kit.card} key={point.title}>
          <PointBody point={point} />
        </li>
      ))}
    </ul>
  );
}

export type PictureLink = {
  href: string;
  title: string;
  text?: string;
  image: { src: string; alt: string; title?: string };
};

/** Cards that are links as a whole. `lead` gives the first one the full row. */
export function PictureCards({
  items,
  lead = false,
  level: Title = "h3",
}: {
  items: PictureLink[];
  lead?: boolean;
  level?: "h2" | "h3";
}) {
  return (
    <ul
      className={`${kit.pictures}${lead ? ` ${kit.withLead}` : ""}`}
      style={pictureColumns(lead ? items.length - 1 : items.length)}
    >
      {items.map((item, index) => (
        <li key={item.href}>
          <Link href={item.href} className={kit.picture}>
            <span className={kit.pictureFrame}>
              <Image
                src={item.image.src}
                alt={item.image.alt}
                title={item.image.title}
                fill
                sizes={
                  lead && index === 0
                    ? "(max-width: 1023px) 100vw, 55vw"
                    : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                }
              />
            </span>
            <span className={kit.pictureText}>
              <Title>{item.title}</Title>
              {item.text ? <span className={kit.pictureNote}>{item.text}</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Links with a title and a line of text, no picture. */
export function LinkCards({ items }: { items: { href: string; title: string; text?: string; picture?: string }[] }) {
  return (
    <ul className={kit.linkCards} style={columns(items.length)}>
      {items.map((item) => (
        <li key={item.href}>
          <LinkOrMail href={item.href}>
            {item.picture ? (
              <Image className={kit.linkPicture} src={item.picture} alt="" width={48} height={48} unoptimized />
            ) : null}
            <span>
              <h3>{item.title}</h3>
              {item.text ? <span>{item.text}</span> : null}
            </span>
            <ArrowRight aria-hidden="true" strokeWidth={2.2} />
          </LinkOrMail>
        </li>
      ))}
    </ul>
  );
}

function LinkOrMail({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href}>{children}</Link>;
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} rel="nofollow">
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function LinkPills({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className={kit.links}>
      {items.map((item) => (
        <li key={item.href}>
          <LinkOrMail href={item.href}>{item.label}</LinkOrMail>
        </li>
      ))}
    </ul>
  );
}

// Daylight pictures for the last section, so it stands clear of the dark footer under it.
const CLOSING_PHOTOS = [
  "/seo-images/global-export-logistics-silica-gel-desiccant.webp",
  "/blog-covers/industrial-packaging-protection-solutions.webp",
  "/blog-covers/is-silica-gel-toxic-safety-guide.webp",
  "/blog-covers/silica-gel-bulk-pricing-factors-for-exporters.webp",
  "/blog-covers/silica-gel-shelf-life-and-storage-guide.webp",
  "/blog-covers/container-desiccant-vs-silica-gel.webp",
  "/applications/warehouse-inventory.webp",
];

function closingPhoto(title: string) {
  const sum = [...title].reduce((total, letter) => (total * 31 + letter.charCodeAt(0)) >>> 0, 7);
  return CLOSING_PHOTOS[sum % CLOSING_PHOTOS.length];
}

/** The last word on a page: one line, one offer, up to two buttons, beside a picture. */
export function Closing({
  title,
  text,
  primary,
  secondary,
  links,
}: {
  title: string;
  text?: ReactNode;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  links?: { href: string; label: string }[];
}) {
  const buttons: [{ href: string; label: string }, string][] = [
    [primary, base.primary],
    ...(secondary ? [[secondary, base.outline] as [{ href: string; label: string }, string]] : []),
  ];
  return (
    <section className={kit.closing}>
      <div className={kit.closingPhoto} aria-hidden="true">
        <Image src={closingPhoto(title)} alt="" fill sizes="(max-width: 760px) 100vw, 60vw" />
      </div>
      <div className={base.wrap}>
        <div>
          <Heading text={title} />
          {text ? <p>{text}</p> : null}
          <div>
            {buttons.map(([button, look]) =>
              button.href.startsWith("/") || button.href.startsWith("#") ? (
                <Link className={`${base.button} ${look}`} href={button.href} key={button.label}>
                  {button.label}
                </Link>
              ) : (
                <a className={`${base.button} ${look}`} href={button.href} key={button.label} rel="noopener noreferrer">
                  {button.label}
                </a>
              ),
            )}
          </div>
          {links ? (
            <p className={kit.closingLinks}>
              {links.map((link) =>
                link.href.startsWith("/") ? (
                  <Link href={link.href} key={link.href}>
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} key={link.href} rel="noopener noreferrer">
                    {link.label}
                  </a>
                ),
              )}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Closed rows (DetailRows) with an offer that stays beside them. */
export function Beside({
  title,
  text,
  primary,
  secondary,
  children,
}: {
  title: string;
  text?: ReactNode;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className={kit.section}>
      <div className={`${base.wrap} ${kit.beside}`}>
        <aside className={kit.offer}>
          <h2>{title}</h2>
          {text ? <p>{text}</p> : null}
          <div>
            <Link className={`${base.button} ${base.primary}`} href={primary.href}>
              {primary.label}
            </Link>
            {secondary ? (
              <Link className={`${base.button} ${base.ghost}`} href={secondary.href}>
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </aside>
        {children}
      </div>
    </section>
  );
}

/** Photos that are not links, each with a line saying what it shows. */
export function Photos({ items }: { items: { src: string; alt: string; title: string; text: string }[] }) {
  return (
    <ul className={kit.pictures} style={pictureColumns(items.length)}>
      {items.map((item) => (
        <li key={item.src}>
          <figure>
            <span className={kit.pictureFrame}>
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            </span>
            <figcaption className={kit.caption}>
              <b>{item.title}.</b> {item.text}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** A page to read: the text in one column, its contents and an offer beside it. */
export function Reading({
  label,
  contents,
  offer,
  children,
}: {
  label: string;
  contents: { id: string; label: string }[];
  offer?: { title: string; text: ReactNode; primary: { href: string; label: string }; secondary?: { href: string; label: string } };
  children: ReactNode;
}) {
  return (
    <div className={`${base.wrap} ${kit.reading}`}>
      <div className={kit.article}>{children}</div>
      <aside className={kit.side} aria-label="On this page">
        <nav className={kit.contents} aria-label="Contents">
          <b>{label}</b>
          {contents.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        {offer ? (
          <div className={kit.offer}>
            <b>{offer.title}</b>
            <p>{offer.text}</p>
            <div>
              <Link className={`${base.button} ${base.primary}`} href={offer.primary.href}>
                {offer.primary.label}
              </Link>
              {offer.secondary ? (
                <Link className={`${base.button} ${base.ghost}`} href={offer.secondary.href}>
                  {offer.secondary.label}
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
