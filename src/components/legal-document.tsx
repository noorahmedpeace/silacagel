import Link from "next/link";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { PageShell, Reading } from "@/components/site/sections";


// Shared layout for /privacy-policy and /terms-of-use. A legal page is read
// to find one clause, not scrolled like a landing page, so it gets a document
// layout: one readable column, numbered sections (people cite "section 4"),
// and a sticky contents list on wide screens. The section numbers are real
// structure, not decoration.

export type LegalSection = { title: string; body: string[]; bullets?: string[] };

function slug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LegalDocument({
  title,
  intro,
  effective,
  sections,
  related,
  footnote,
}: {
  title: string;
  intro: string;
  effective: string;
  sections: LegalSection[];
  related: { href: string; label: string }[];
  footnote?: string;
}) {
  return (
    <PageShell>
      <PageHero
        size="slim"
        scene="documents"
        crumbs={[
          { name: "Home", href: "/" },
          { name: title, href: `/${slug(title)}` },
        ]}
        title={title}
        lead={intro}
      >
        <p className={heroStyles.note}>
          Effective <time>{effective}</time>
        </p>
      </PageHero>

      <Reading
        label="On this page"
        contents={sections.map((s, i) => ({ id: slug(s.title), label: `${i + 1}. ${s.title}` }))}
      >
        <div className={kit.legal}>
          {sections.map((s) => (
            <section key={s.title} id={slug(s.title)}>
              <h2>{s.title}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {s.bullets ? (
                <ul className={kit.bullets}>
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        <section>
          <h2>Related</h2>
          <ul className={kit.links}>
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
              </li>
            ))}
          </ul>
          {footnote ? <p>{footnote}</p> : null}
        </section>
      </Reading>
    </PageShell>
  );
}
