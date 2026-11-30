import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDict } from "@/lib/i18n";
import { places } from "@/content/data";
import { categoryGlyph } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { PageHero } from "@/components/PageHero";

// shortcut: wide tiles hand-picked so 10 places fill a 3-column grid evenly; move to a CMS "featured" flag in Phase 7.
const wide = new Set(["st-tryphon-cathedral", "st-john-fortress"]);

export async function generateMetadata({ params }: PageProps<"/[lang]/places">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return { title: t.allPlaces, description: t.pages.placesLead };
}

export default async function Places({ params }: PageProps<"/[lang]/places">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    <>
      <PageHero photo="st-john-fortress" title={t.allPlaces} lead={t.pages.placesLead} />
      <section className="listing">
        <ul className="place-tiles">
          {places.map((p) => (
            <li key={p.slug} className={wide.has(p.slug) ? "wide" : undefined}>
              <Link href={`/${lang}/places/${p.slug}`} className="ms-card place-tile">
                {p.photo ? (
                  <Photo id={p.photo} alt={p.name[lang]} sizes={wide.has(p.slug) ? "(min-width: 900px) 66vw, 100vw" : "(min-width: 900px) 33vw, 100vw"} inLink />
                ) : (
                  <span className="place-tile-empty" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="120" height="120"><path d={categoryGlyph[p.category]} fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                )}
                <span className="ms-label">
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={categoryGlyph[p.category]} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span className="place-tile-cat">{t.category[p.category]}{p.year && ` · ${p.year}`}</span>
                  {p.name[lang]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
