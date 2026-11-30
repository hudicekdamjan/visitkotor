"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { locales, languageNames, type Locale } from "@/lib/i18n";
import { Icon } from "./ui";

type Nav = { home: string; tours: string; map: string; places: string };

const items = (lang: Locale, nav: Nav) => [
  { href: `/${lang}`, label: nav.home, icon: "compass" as const },
  { href: `/${lang}/tours`, label: nav.tours, icon: "route" as const },
  { href: `/${lang}/map`, label: nav.map, icon: "map" as const },
  { href: `/${lang}/places`, label: nav.places, icon: "list" as const },
];

const isActive = (path: string, href: string, lang: Locale) =>
  href === `/${lang}` ? path === href : path.startsWith(href);

export function DesktopNav({ lang, nav, partners }: { lang: Locale; nav: Nav; partners: string }) {
  const path = usePathname();
  return (
    <nav className="desktop-nav" aria-label="Main">
      {[...items(lang, nav), { href: `/${lang}/partners`, label: partners }].map((i) => (
        <Link key={i.href} href={i.href} aria-current={isActive(path, i.href, lang) ? "page" : undefined}>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}

// Mobile dropdown menu (hamburger). Closes on navigation and on Escape.
export function MobileMenu({ lang, nav, partners }: { lang: Locale; nav: Nav; partners: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav id="mobile-menu" className="mobile-menu" hidden={!open} aria-label="Main">
        {[...items(lang, nav), { href: `/${lang}/partners`, label: partners, icon: "pin" as const }].map((i) => (
          <Link key={i.href} href={i.href} aria-current={isActive(path, i.href, lang) ? "page" : undefined}>
            <Icon name={i.icon} size={22} />
            <span>{i.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

// Lets CSS turn the see-through header on the home hero solid once the page scrolls.
export function ScrollFlag() {
  useEffect(() => {
    let state: boolean | undefined;
    // Touch the DOM only when crossing the threshold, not on every scroll frame.
    const on = () => {
      const next = window.scrollY > 40;
      if (next !== state) document.documentElement.toggleAttribute("data-scrolled", (state = next));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return null;
}

// Swaps only the locale segment so the visitor stays on the same page.
export function LanguageSwitch({ lang }: { lang: Locale }) {
  const path = usePathname();
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {locales.map((l) => (
        <Link
          key={l}
          href={path.replace(/^\/[^/]+/, `/${l}`)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          title={languageNames[l]}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

// Mobile language dropdown: current code in the header, full language names in the list.
export function LanguageMenu({ lang }: { lang: Locale }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div className="lang-menu" ref={box}>
      <button type="button" aria-haspopup="true" aria-expanded={open} aria-label={`Language: ${languageNames[lang]}`} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        {lang.toUpperCase()}
        <svg className="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="lang-menu-list">
          {locales.map((l) => (
            <li key={l}>
              <Link href={path.replace(/^\/[^/]+/, `/${l}`)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
                <span>{languageNames[l]}</span>
                <small>{l.toUpperCase()}</small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
