import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, getDict, formatPrice } from "@/lib/i18n";
import { paywallOn } from "@/lib/access";
import { getPlace, getTour } from "@/content/data";
import { categoryGlyph, LogoArt } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { InstallBadges } from "@/components/InstallBadges";
import { PartnersSection } from "@/components/Partners";
import type { PhotoKey } from "@/content/photos";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const featureGlyphs = [
  categoryGlyph.fortress,
  "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  "M4 15v-3a8 8 0 0 1 16 0v3M4 15a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2v-3Zm16 0a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2v-3Z",
  "M3 20 9 9l4 6 3-4 5 9H3Zm11-14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14",
  "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7",
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" {...stroke} strokeWidth={2} /></svg>
);

// Decorative olive branch from the reference design.
const OliveBranch = () => (
  <svg className="olive" viewBox="0 0 220 300" aria-hidden="true">
    <path d="M200 290 C150 230 110 160 60 20" fill="none" stroke="#6b7a3e" strokeWidth="3" strokeLinecap="round" />
    {[
      [178, 250, -40], [160, 222, 35], [146, 196, -45], [132, 168, 30], [118, 142, -50],
      [106, 116, 25], [94, 90, -55], [84, 66, 20], [74, 44, -60], [66, 26, 10],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="34" ry="9" transform={`rotate(${r} ${x} ${y}) translate(${r < 0 ? -26 : 26} 0)`} fill={i % 2 ? "#7d8c4a" : "#5f6e34"} opacity="0.92" />
    ))}
  </svg>
);

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const h = t.home;
  const tour = getTour("old-town-walk")!;
  const showcase = getPlace("st-tryphon-cathedral")!;
  const featureHrefs = ["places", "places", "tours/old-town-walk", "tours", "map", "tours"].map((p) => `/${lang}/${p}`);

  const cards: { href: string; name: string; photo: PhotoKey; glyph: string }[] = [
    { href: "places/st-john-fortress", name: getPlace("st-john-fortress")!.name[lang], photo: "st-john-fortress", glyph: categoryGlyph.fortress },
    { href: "places/st-tryphon-cathedral", name: showcase.name[lang], photo: "st-tryphon-cathedral", glyph: categoryGlyph.church },
    { href: "tours/old-town-walk", name: h.oldTown, photo: "old-town", glyph: categoryGlyph.museum },
    { href: "places/clock-tower", name: getPlace("clock-tower")!.name[lang], photo: "clock-tower", glyph: categoryGlyph.landmark },
  ];

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero-photo">
        <Photo id="hero" alt="" priority sizes="100vw" className="hero-img" />
        <div className="hero-sunset" />
        <div className="hero-shade" />
        <div className="hero-inner">
          <h1>
            {t.heroTitleA}
            <br />
            {t.heroTitleB} <em>{t.heroCity}</em>
          </h1>
          <p className="hero-sub">{h.heroSub}</p>
          <div className="actions">
            <Link className="btn-ref btn-ref-gold" href={`/${lang}/tours/old-town-walk`}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={featureGlyphs[2]} {...stroke} strokeWidth={1.6} /></svg>
              {h.startWalk}{paywallOn && ` · ${formatPrice(lang, tour.priceEur)}`} <Arrow />
            </Link>
            <Link className="btn-ref btn-ref-line" href={`/${lang}/places`}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z" {...stroke} strokeWidth={1.6} /></svg>
              {h.explore} <Arrow />
            </Link>
          </div>
        </div>
        <a className="scroll-cue" href="#features" aria-label={h.scroll}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 6v12m-5-5 5 5 5-5" {...stroke} strokeWidth={1.6} /></svg>
        </a>
      </section>

      {/* ---------- features ---------- */}
      <nav id="features" className="features" aria-label={h.mustTitle}>
        {h.features.map((label, i) => (
          <Link key={label} href={featureHrefs[i]} className="feature">
            <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d={featureGlyphs[i]} {...stroke} /></svg>
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {/* ---------- audio guide ---------- */}
      <section className="guide">
        <div className="guide-sketch" aria-hidden="true">
          <Photo id="st-tryphon-sketch" alt="" sizes="50vw" />
        </div>
        <OliveBranch />
        <div className="guide-phone" aria-hidden="true">
          <div className="phone">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-photo">
                <Photo id={showcase.photo!} alt="" sizes="300px" />
                <LogoArt className="phone-logo" />
              </div>
              <div className="phone-panel">
                <p className="phone-title">{showcase.name[lang]}</p>
                <div className="phone-bar"><span /></div>
                <div className="phone-times"><span>0:00</span><span>−2:45</span></div>
                <div className="phone-controls">
                  <span className="phone-skip">10</span>
                  <span className="phone-play"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg></span>
                  <span className="phone-skip">10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="guide-copy">
          <h2>
            {h.guideTitleA}
            <br />
            {h.guideTitleB}
          </h2>
          <ul className="checks">
            {h.guidePoints.map((pt) => (
              <li key={pt}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#d9a85c" /><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {pt}
              </li>
            ))}
          </ul>
          <div className="guide-cta">
            <Link className="btn-ref btn-ref-navy" href={`/${lang}/tours/old-town-walk`}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" {...stroke} strokeWidth={1.8} /></svg>
              {h.guideCta} <Arrow />
            </Link>
            <span className="guide-price">
              <small>{h.guidePrice}</small> {t.only} {formatPrice(lang, tour.priceEur)}
            </span>
          </div>
          <InstallBadges t={h.install} />
        </div>
        <svg className="guide-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60 C 240 120 480 0 720 40 S 1200 110 1440 30 V120 H0Z" fill="var(--cream)" />
        </svg>
      </section>

      {/* ---------- must-see ---------- */}
      <section className="mustsee">
        <div className="mustsee-head">
          <div>
            <h2>{h.mustTitle}</h2>
          </div>
          <Link className="link-arrow" href={`/${lang}/places`}>
            {h.mustAll} <Arrow />
          </Link>
        </div>
        <ul className="ms-cards">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={`/${lang}/${c.href}`} className="ms-card">
                <Photo id={c.photo} alt={c.name} sizes="(min-width: 900px) 25vw, 80vw" inLink />
                <span className="ms-label">
                  <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d={c.glyph} {...stroke} /></svg>
                  {c.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PartnersSection lang={lang} t={t} />

      {/* ---------- closing banner ---------- */}
      <section className="banner">
        <Photo id="banner" alt="" sizes="100vw" className="banner-img" />
        <div className="banner-shade" />
        <div className="banner-inner">
          <LogoArt className="banner-logo" />
          <p className="banner-quote">
            {h.bannerA}
            <br />
            {h.bannerB}
          </p>
          <Link className="btn-ref btn-ref-line" href={`/${lang}/map`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" {...stroke} strokeWidth={1.6} /></svg>
            {h.bannerCta} <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
