"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Category } from "@/content/data";
import { categoryGlyph, Icon } from "./ui";
import { AudioPlayer, type PlayerLabels } from "./AudioPlayer";
import { Photo } from "./Photo";
import type { PhotoKey } from "@/content/photos";

export type MapPlace = {
  slug: string;
  category: Category;
  name: string;
  summary: string;
  history?: string; // absent while the place is locked
  year?: string;
  coords: [number, number];
  audio?: string;
  photo?: PhotoKey;
  lockedBy?: { text: string; href: string }; // set when the paywall hides this place's story and audio
};

type Strings = {
  categories: Record<Category, string>;
  allTypes: string;
  directions: string;
  openPlace: string;
  audioSoon: string;
  audioStory: string;
  player: PlayerLabels;
  close: string;
  lock: { title: string; cta: string };
};

// shortcut: OpenFreeMap public tiles (free, no key). Move to self-hosted PMTiles on R2 if traffic or terms require it.
const STYLE = "https://tiles.openfreemap.org/styles/positron";
const OLD_TOWN: [number, number] = [18.7712, 42.4246];
// Keep the chosen pin visible beside the sheet: bottom sheet on phones, side panel on desktop.
const sheetOffset = (): [number, number] => (window.innerWidth >= 900 ? [-200, 0] : [0, -120]);

export function MapView({ lang, places, t, focus, visible }: { lang: string; places: MapPlace[]; t: Strings; focus?: string; visible: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | undefined>(undefined);
  const markers = useRef(new Map<string, HTMLElement>());
  const [selected, setSelected] = useState<MapPlace | undefined>(() => places.find((p) => p.slug === focus));
  const selectedRef = useRef(selected);
  const [filter, setFilter] = useState<Category | "all">("all");
  const categories = [...new Set(places.map((p) => p.category))];

  // A new ?place= in the URL selects that place; an empty one keeps whatever the visitor had open.
  const [prevFocus, setPrevFocus] = useState(focus);
  if (focus !== prevFocus) {
    setPrevFocus(focus);
    if (focus) setSelected(places.find((p) => p.slug === focus));
  }

  // Built once and kept alive for the whole visit (see PersistentMap).
  useEffect(() => {
    let cancelled = false;
    const els = markers.current;
    import("maplibre-gl").then((ml) => {
      if (cancelled || !box.current) return;
      // Bundlers break MapLibre's own worker URL; serve the copy that postinstall puts in /public.
      ml.setWorkerUrl("/maplibre-gl-worker.mjs");
      const start = selectedRef.current;
      const m = new ml.Map({
        container: box.current,
        style: { version: 8, sources: {}, layers: [] },
        center: start ? [start.coords[1], start.coords[0]] : OLD_TOWN,
        zoom: start ? 17.5 : 16.4,
        attributionControl: { compact: true },
      });
      mapRef.current = m;
      // The style's US road-shield layers carry invalid filters (console warnings) and mean nothing in Kotor.
      m.setStyle(STYLE, { transformStyle: (_, next) => ({ ...next, layers: next.layers.filter((l) => !l.id.includes("shield")) }) });
      m.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
      m.addControl(new ml.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true }), "top-right");

      for (const p of places) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = `pin pin-${p.category}`;
        el.setAttribute("aria-label", `${p.name} (${t.categories[p.category]})`);
        el.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${categoryGlyph[p.category]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          setSelected(p);
        });
        new ml.Marker({ element: el }).setLngLat([p.coords[1], p.coords[0]]).addTo(m);
        els.set(p.slug, el);
      }
      if (start) m.easeTo({ center: [start.coords[1], start.coords[0]], offset: sheetOffset(), duration: 0 });
      else {
        // Frame every place on first open (top padding clears the filter chips).
        const b = new ml.LngLatBounds();
        for (const p of places) b.extend([p.coords[1], p.coords[0]]);
        m.fitBounds(b, { padding: { top: 70, bottom: 40, left: 40, right: 60 }, duration: 0, maxZoom: 17 });
      }
      m.on("click", () => setSelected(undefined));
      m.on("error", (e) => console.error("map:", e.error?.message));
    });
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = undefined;
      els.clear();
    };
  }, [places, t]);

  // Glide to whichever place is selected, whether by tapping a pin or via the URL.
  useEffect(() => {
    selectedRef.current = selected;
    if (selected) mapRef.current?.easeTo({ center: [selected.coords[1], selected.coords[0]], offset: sheetOffset(), duration: 400 });
  }, [selected]);

  // The map lives in a hidden container while other tabs are open; re-measure when it comes back.
  useEffect(() => {
    if (visible) mapRef.current?.resize();
  }, [visible]);

  // Filter and highlight by toggling marker elements; the map itself is never rebuilt.
  useEffect(() => {
    for (const p of places) {
      const el = markers.current.get(p.slug);
      if (!el) continue;
      el.hidden = filter !== "all" && p.category !== filter;
      el.classList.toggle("is-active", selected?.slug === p.slug);
    }
  }, [filter, selected, places]);

  return (
    <div className="map-wrap">
      <div ref={box} className="map" />

      <div className="map-filters" role="group" aria-label={t.allTypes}>
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{t.allTypes}</button>
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d={categoryGlyph[c]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.categories[c]}
          </button>
        ))}
      </div>

      {selected && (
        <section className="sheet" aria-label={selected.name}>
          <button type="button" className="sheet-close" onClick={() => setSelected(undefined)} aria-label={t.close}>
            <Icon name="close" size={20} />
          </button>
          {selected.photo && <Photo key={selected.slug} id={selected.photo} alt={selected.name} sizes="400px" className="sheet-photo" />}
          <h2>{selected.name}</h2>
          <p className="sheet-meta">
            {t.categories[selected.category]}
            {selected.year && ` · ${selected.year}`}
          </p>
          <p className="sheet-sum">{selected.summary}</p>
          {selected.lockedBy ? (
            <div className="lock-card">
              <p className="lock-title"><Icon name="lock" size={18} /> {t.lock.title}</p>
              <p>{selected.lockedBy.text}</p>
              <Link className="btn-ref btn-ref-gold" href={selected.lockedBy.href}>{t.lock.cta} <Icon name="arrow" size={18} /></Link>
            </div>
          ) : selected.audio ? (
            <div className="audio-card-live">
              <strong><Icon name="headphones" size={18} /> {t.audioStory}</strong>
              <AudioPlayer key={selected.slug} src={selected.audio} title={selected.name} artist="Visit Kotor" labels={t.player} />
            </div>
          ) : (
            <p className="sheet-audio"><Icon name="headphones" size={18} /> {t.audioSoon}</p>
          )}
          {selected.history && <p className="sheet-history">{selected.history}</p>}
          <div className="sheet-actions">
            <Link className="btn btn-navy" href={`/${lang}/places/${selected.slug}`}>
              {t.openPlace} <Icon name="arrow" size={18} />
            </Link>
            <a
              className="btn btn-ghost-dark"
              href={`https://www.google.com/maps/dir/?api=1&destination=${selected.coords[0]},${selected.coords[1]}&travelmode=walking`}
              target="_blank"
              rel="noopener"
            >
              <Icon name="walk" size={18} /> {t.directions}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
