import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDict } from "@/lib/i18n";
import { getPlace, getTour, toursWithPlace } from "@/content/data";
import { Icon, PhotoSlot } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { AudioPlayer } from "@/components/AudioPlayer";
import { openPlaces } from "@/lib/access";

export async function generateMetadata({ params }: PageProps<"/[lang]/places/[slug]">) {
  const { lang, slug } = await params;
  const place = getPlace(slug);
  if (!place || !hasLocale(lang)) return {};
  return { title: place.name[lang], description: place.summary[lang] };
}

// The "listening" screen: the core of the product. Photo + title, the player overlapping it, then the story.
export default async function PlacePage({ params, searchParams }: PageProps<"/[lang]/places/[slug]">) {
  const { lang, slug } = await params;
  const place = getPlace(slug);
  if (!place || !hasLocale(lang)) notFound();
  const t = getDict(lang);

  // Tour context comes from ?tour=, otherwise the first tour this place belongs to.
  const { tour: tourParam } = await searchParams;
  const candidate = typeof tourParam === "string" ? getTour(tourParam) : undefined;
  const tour = candidate?.stops.includes(slug) ? candidate : toursWithPlace(slug)[0];
  const idx = tour ? tour.stops.indexOf(slug) : -1;
  const unlocked = (await openPlaces()).has(slug);
  const audioSrc = place.audio?.[lang];
  const stopHref = (s: string) => `/${lang}/places/${s}?tour=${tour!.slug}`;
  const prev = tour && idx > 0 ? getPlace(tour.stops[idx - 1]) : undefined;
  const next = tour && idx < tour.stops.length - 1 ? getPlace(tour.stops[idx + 1]) : undefined;

  return (
    <article className="place">
      <header className="place-top">
        {place.photo ? (
          <Photo id={place.photo} alt={place.name[lang]} priority className="place-top-img" />
        ) : (
          <PhotoSlot category={place.category} label={t.photoPending} tall />
        )}
        <div className="place-top-shade" />
        <div className="place-top-inner">
          {tour && (
            <Link className="place-crumb" href={`/${lang}/tours/${tour.slug}`}>
              <Icon name="back" size={16} /> {tour.name[lang]}
              <span>{t.stopOf(idx + 1, tour.stops.length)}</span>
            </Link>
          )}
          <h1>{place.name[lang]}</h1>
          <p className="place-meta">
            {t.category[place.category]}
            {place.year && ` · ${place.year}`}
          </p>
          {tour && (
            <div className="place-progress" aria-hidden="true">
              {tour.stops.map((s, i) => <span key={s} className={i <= idx ? "done" : undefined} />)}
            </div>
          )}
        </div>
      </header>

      <div className="place-body">
        {!unlocked && tour ? (
          <section className="lock-card" aria-label={t.lock.title}>
            <p className="lock-title"><Icon name="lock" size={18} /> {t.lock.title}</p>
            <p>{t.lock.body(tour.name[lang])}</p>
            <Link className="btn-ref btn-ref-gold" href={`/${lang}/tours/${tour.slug}`}>{t.lock.cta} <Icon name="arrow" size={18} /></Link>
          </section>
        ) : audioSrc ? (
          <section className="listen" aria-label={t.audioStory}>
            <p className="listen-label"><Icon name="headphones" size={18} /> {t.audioStory}</p>
            <AudioPlayer src={audioSrc} title={place.name[lang]} artist={tour ? tour.name[lang] : "Visit Kotor"} labels={t.player} />
          </section>
        ) : (
          <section className="listen listen-pending" aria-label={t.audioStory}>
            <span className="audio-icon"><Icon name="headphones" size={24} /></span>
            <span>
              <strong>{t.audioStory}</strong>
              <span>{t.audioPending}</span>
            </span>
          </section>
        )}

        <ul className="place-facts">
          <li><Icon name="clock" size={18} /> {t.visitTime}: <strong>{place.visitMinutes} {t.min}</strong></li>
          <li>
            <Link href={`/${lang}/map?place=${place.slug}`}><Icon name="map" size={18} /> {t.showOnMap}</Link>
          </li>
        </ul>

        <p className="place-lead">{place.summary[lang]}</p>
        {unlocked && (
          <>
            <h2>{t.history}</h2>
            <p className="prose story">{place.history[lang]}</p>
            <p className="fine">{t.draftNote}</p>
          </>
        )}
      </div>

      {tour && (prev || next) && (
        <nav className="stop-nav" aria-label={t.partOf}>
          {prev ? (
            <Link className="stop-prev" href={stopHref(prev.slug)} aria-label={`${t.prev}: ${prev.name[lang]}`}>
              <Icon name="back" size={20} />
            </Link>
          ) : <span />}
          {next && (
            <Link className="stop-next" href={stopHref(next.slug)}>
              <span>
                <small>{t.next}</small>
                {next.name[lang]}
              </span>
              <Icon name="arrow" size={20} />
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
