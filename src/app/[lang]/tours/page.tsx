import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDict, formatPrice } from "@/lib/i18n";
import { tours } from "@/content/data";
import { Difficulty, Icon } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { PageHero } from "@/components/PageHero";

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return { title: t.allTours, description: t.pages.toursLead };
}

export default async function Tours({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    <>
      <PageHero photo="old-town" title={t.allTours} lead={t.pages.toursLead} />
      <section className="listing">
        <ul className="tour-grid">
          {tours.map((tour) => (
            <li key={tour.slug}>
              <Link href={`/${lang}/tours/${tour.slug}`} className="tour-tile">
                <span className="tour-tile-photo">
                  {tour.photo && <Photo id={tour.photo} alt={tour.name[lang]} sizes="(min-width: 900px) 50vw, 100vw" inLink />}
                  <span className="tour-tile-price"><small>{t.only}</small> {formatPrice(lang, tour.priceEur)}</span>
                  <span className="tour-tile-diff"><Difficulty level={tour.difficulty} label={t.difficulty.levels[tour.difficulty]} /></span>
                </span>
                <span className="tour-tile-body">
                  <span className="tour-tile-name">{tour.name[lang]}</span>
                  <span className="tour-tile-desc">{tour.description[lang]}</span>
                  <span className="tour-tile-foot">
                    <span className="tour-tile-meta">
                      <span><Icon name="pin" size={16} /> {tour.stops.length} {t.stops}</span>
                      <span><Icon name="clock" size={16} /> {tour.durationMinutes} {t.min}</span>
                      <span><Icon name="route" size={16} /> {tour.distanceKm.toLocaleString("de-DE")} {t.km}</span>
                      {tour.climbM > 0 && <span>↑ {tour.climbM} m {t.difficulty.climb}</span>}
                    </span>
                    <span className="tour-tile-cta">{t.pages.viewTour} <Icon name="arrow" size={16} /></span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
