"use client";
import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { MapView, type MapPlace } from "./MapView";

type MapStrings = React.ComponentProps<typeof MapView>["t"];

// Mounted in the layout so the map survives tab switches: it loads once, on the first visit to /map,
// then only hides while the visitor is on other pages, keeping position, zoom and the open place.
export function PersistentMap({ lang, places, t }: { lang: string; places: MapPlace[]; t: MapStrings }) {
  const visible = usePathname() === `/${lang}/map`;
  const place = useSearchParams().get("place") ?? undefined;
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) setMounted(true);
  if (!mounted) return null;

  return (
    <div className="map-shell" hidden={!visible}>
      <MapView lang={lang} places={places} t={t} focus={visible ? place : undefined} visible={visible} />
    </div>
  );
}
