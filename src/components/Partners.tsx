import Link from "next/link";
import Image from "next/image";
import type { Locale, Dict } from "@/lib/i18n";
import { partners } from "@/content/partners";

// Partner showcase: real partners when there are any, otherwise open "your business here" slots that sell the spot.
export function PartnersSection({ lang, t }: { lang: Locale; t: Dict }) {
  const p = t.partners;
  const shown = [...partners].sort((a, b) => rank(b.tier) - rank(a.tier));
  const openSlots = Math.max(0, 4 - shown.length);

  // No partners yet: one invitation band instead of empty boxes, which read as an unfinished site.
  if (shown.length === 0)
    return (
      <section className="partners partners-invite">
        <div className="invite">
          <div>
            <h2>{p.inviteTitle}</h2>
            <p className="invite-sub">{p.pageLead}</p>
          </div>
          <Link className="btn-ref btn-ref-navy" href={`/${lang}/partners`}>
            {p.becomeCta}
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </section>
    );

  return (
    <section className="partners">
      <div className="partners-head">
        <div>
          <h2>{p.title}</h2>
        </div>
        <Link className="btn-ref btn-ref-navy" href={`/${lang}/partners`}>
          {p.becomeCta}
        </Link>
      </div>
      <ul className="partner-grid">
        {shown.map((x) => (
          <li key={x.slug}>
            <a className={`partner-card tier-${x.tier}`} href={x.url} target="_blank" rel="sponsored noopener">
              <span className="partner-logo">
                {x.logo ? <Image src={x.logo} alt={x.name} width={160} height={80} /> : <strong>{x.name}</strong>}
              </span>
              <span className="partner-type">{p.types[x.type]}</span>
              <span className="partner-name">{x.name}</span>
              <span className="partner-blurb">{x.blurb[lang]}</span>
            </a>
          </li>
        ))}
        {Array.from({ length: openSlots }, (_, i) => (
          <li key={`slot-${i}`}>
            <Link className="partner-card partner-slot" href={`/${lang}/partners`}>
              <span className="partner-plus" aria-hidden="true">+</span>
              <span className="partner-name">{p.yourSpot}</span>
              <span className="partner-blurb">{p.yourSpotSub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const rank = (tier: string) => ({ premium: 3, featured: 2, basic: 1 })[tier] ?? 0;
