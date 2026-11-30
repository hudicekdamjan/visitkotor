import Image from "next/image";
import { photos, type PhotoKey, type PhotoMeta } from "@/content/photos";

const creditText = (c: { author: string; license?: string }) => `© ${c.author}${c.license ? ` · ${c.license}` : ""}`;

// One component for every photograph: sharp responsive image + the attribution its licence requires.
export function Photo({
  id,
  alt,
  sizes = "100vw",
  priority,
  className,
  inLink,
}: {
  id: PhotoKey;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  inLink?: boolean; // inside a card link: credit as plain text, since links cannot nest
}) {
  const p: PhotoMeta = photos[id];
  return (
    <figure className={`photo ${className ?? ""}`}>
      <Image src={p.src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: p.focus ?? "50% 50%" }} />
      {p.credit && (
        <figcaption className="credit">
          {inLink || !p.credit.source ? (
            <span>{creditText(p.credit)}</span>
          ) : (
            <a href={p.credit.source} target="_blank" rel="noopener">
              {creditText(p.credit)}
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
