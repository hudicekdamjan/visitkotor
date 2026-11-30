import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDict, locales, formatPrice } from "@/lib/i18n";
import { tours, getTour, getPlace } from "@/content/data";
import { Difficulty, Icon, categoryGlyph } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { ownedTours, paywallOn } from "@/lib/access";

export const generateStaticParams = () => locales.flatMap((lang) => tours.map((t) => ({ lang, slug: t.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const { lang, slug } = await params;
  const tour = getTour(slug);
  if (!tour || !hasLocale(lang)) return {};
  return { title: tour.name[lang], description: tour.description[lang] };
}

export default async function TourPage({ params }: PageProps<"/[lang]/tours/[slug]">) {
  const { lang, slug } = await params;
  const tour = getTour(slug);
  if (!tour || !hasLocale(lang)) notFound();
  const t = getDict(lang);
  const pg = t.pages;
  const stops = tour.stops.map((s) => getPlace(s)!);
  const startHref = `/${lang}/places/${stops[0].slug}?tour=${tour.slug}`;
  const price = formatPrice(lang, tour.priceEur);
  const owned = (await ownedTours()).includes(tour.slug);

  return (
    <article className="tour">
      <header className="place-top tour-top">
        {tour.photo && <Photo id={tour.photo} alt={tour.name[lang]} priority className="place-top-img" />}
        <div className="place-top-shade" />
        <div className="place-top-inner tour-top-inner">
          <Link className="place-crumb" href={`/${lang}/tours`}>
            <Icon name="back" size={16} /> {t.allTours}
          </Link>
          <h1>{tour.name[lang]}</h1>
          <ul className="tour-chips">
            <li><Icon name="pin" size={16} /> {stops.length} {t.stops}</li>
            <li><Icon name="clock" size={16} /> {tour.durationMinutes} {t.min}</li>
            <li><Icon name="route" size={16} /> {tour.distanceKm.toLocaleString("de-DE")} {t.km}</li>
            {tour.climbM > 0 && <li>↑ {tour.climbM} m {t.difficulty.climb}</li>}
            <li className="chip-diff"><Difficulty level={tour.difficulty} label={t.difficulty.levels[tour.difficulty]} /></li>
          </ul>
        </div>
      </header>

      <div className="tour-layout">
        <aside className="tour-buy">
          <p className="tour-buy-label">{pg.priceLabel}</p>
          <p className="tour-buy-price">{price}</p>
          <ul className="tour-buy-list">
            {pg.includes.map((it) => (
              <li key={it}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" style={{ fill: "var(--gold-light)" }} /><path d="m7.5 12.5 3 3 6-6.5" fill="none" style={{ stroke: "var(--navy)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {it}
              </li>
            ))}
          </ul>
          {owned ? (
            <Link className="btn-ref btn-ref-gold tour-buy-cta" href={startHref}>
              <Icon name="headphones" /> {t.startTour}
            </Link>
          ) : (
            // Plain <a>: the checkout is a route handler that redirects, not a page.
            <a className="btn-ref btn-ref-gold tour-buy-cta" href={`/api/checkout?tour=${tour.slug}&lang=${lang}`}>
              <Icon name="lock" /> {t.lock.cta} · {price}
            </a>
          )}
          {paywallOn && !owned && <p className="tour-buy-note">{pg.priceNote}</p>}
        </aside>

        <div className="tour-main">
          <p className="tour-lead">{tour.description[lang]}</p>
          <section className={`diff-card diff-card-${tour.difficulty}`} aria-label={t.difficulty.label}>
            <p className="diff-card-head">
              <span>{t.difficulty.label}</span>
              <Difficulty level={tour.difficulty} label={t.difficulty.levels[tour.difficulty]} />
            </p>
            <p className="diff-card-note">{t.difficulty.notes[tour.difficulty]}</p>
          </section>
          <h2>{pg.stopsTitle}</h2>
          <ol className="timeline">
            {stops.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/${lang}/places/${p.slug}?tour=${tour.slug}`} className="tl-stop">
                  <span className="tl-num">{i + 1}</span>
                  <span className="tl-thumb">
                    {p.photo ? (
                      <Photo id={p.photo} alt="" sizes="96px" inLink />
                    ) : (
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={categoryGlyph[p.category]} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </span>
                  <span className="tl-body">
                    <span className="tl-meta">{t.category[p.category]} · {p.visitMinutes} {t.min}</span>
                    <span className="tl-name">{p.name[lang]}</span>
                    <span className="tl-sum">{p.summary[lang]}</span>
                  </span>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
