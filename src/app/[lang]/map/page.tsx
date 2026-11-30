import { notFound } from "next/navigation";
import { hasLocale, getDict } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDict(lang).mapTitle } : {};
}

// The map itself is rendered by PersistentMap in the layout, so it stays alive across tabs.
export default async function MapPage({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <h1 className="sr-only">{getDict(lang).mapTitle}</h1>;
}
