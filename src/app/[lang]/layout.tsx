import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { EB_Garamond, Manrope } from "next/font/google";
import { locales, hasLocale, htmlLang, getDict } from "@/lib/i18n";
import Link from "next/link";
import { Logo } from "@/components/ui";
import { DesktopNav, LanguageMenu, LanguageSwitch, MobileMenu, ScrollFlag } from "@/components/Chrome";
import { PersistentMap } from "@/components/PersistentMap";
import { places, toursWithPlace } from "@/content/data";
import { openPlaces } from "@/lib/access";
import { PARTNER_EMAIL } from "@/content/partners";
import { Suspense } from "react";
import "../globals.css";

// EB Garamond: Cormorant drew the caron on ž/š/č detached from the letter.
const display = EB_Garamond({
  // Only Latin is preloaded; add "cyrillic" here when Cyrillic content (RU, Serbian Cyrillic) goes live.
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const metadata: Metadata = {
  metadataBase: new URL("https://visitkotor.com"),
  title: { default: "Visit Kotor — Audio guide & self-guided tours", template: "%s · Visit Kotor" },
  // A test deploy (SITE_PREVIEW=1) must not be indexed before launch.
  ...(process.env.SITE_PREVIEW === "1" && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = { themeColor: "#14233a", width: "device-width", initialScale: 1 };

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const open = await openPlaces();

  return (
    <html lang={htmlLang[lang]} className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        <header className="site-header">
          <Logo lang={lang} />
          <DesktopNav lang={lang} nav={t.nav} partners={t.partnersNav} />
          <div className="header-actions">
            <LanguageSwitch lang={lang} />
            <LanguageMenu lang={lang} />
            <MobileMenu lang={lang} nav={t.nav} partners={t.partners.becomeCta} />
          </div>
        </header>
        <main id="main">{children}</main>
        <Suspense>
          <PersistentMap
            lang={lang}
            places={places.map((p) => {
              // A locked place reaches the browser without its story or audio.
              const unlocked = open.has(p.slug);
              const tour = toursWithPlace(p.slug)[0];
              return {
                slug: p.slug,
                category: p.category,
                name: p.name[lang],
                summary: p.summary[lang],
                history: unlocked ? p.history[lang] : undefined,
                year: p.year,
                coords: p.coords,
                audio: unlocked ? p.audio?.[lang] : undefined,
                photo: p.photo,
                lockedBy: unlocked || !tour ? undefined : { text: t.lock.body(tour.name[lang]), href: `/${lang}/tours/${tour.slug}` },
              };
            })}
            t={{
              categories: t.category,
              allTypes: t.allTypes,
              directions: t.directions,
              openPlace: t.openPlace,
              audioSoon: t.audioSoon,
              audioStory: t.audioStory,
              player: t.player,
              close: t.close,
              lock: { title: t.lock.title, cta: t.lock.cta },
            }}
          />
        </Suspense>
        <footer className="site-footer">
          <div className="footer-top">
            <div className="footer-brand">
              <Logo lang={lang} className="logo-footer" />
              <p>{t.independent}</p>
            </div>
            <nav className="footer-col" aria-label={t.footer.explore}>
              <p className="footer-head">{t.footer.explore}</p>
              <Link href={`/${lang}/tours`}>{t.nav.tours}</Link>
              <Link href={`/${lang}/places`}>{t.nav.places}</Link>
              <Link href={`/${lang}/map`}>{t.nav.map}</Link>
            </nav>
            <nav className="footer-col" aria-label={t.footer.business}>
              <p className="footer-head">{t.footer.business}</p>
              <Link href={`/${lang}/partners`}>{t.partners.becomeCta}</Link>
              <a href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} visitkotor.com</p>
            <p>{t.footer.photos}</p>
          </div>
        </footer>
        <ScrollFlag />
      </body>
    </html>
  );
}
