import { Photo } from "./Photo";
import type { PhotoKey } from "@/content/photos";

// Shared photo header for listing pages, in the same language as the home hero.
export function PageHero({ photo, title, lead, children }: {
  photo: PhotoKey;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <Photo id={photo} alt="" priority className="page-hero-img" />
      <div className="page-hero-shade" />
      <div className="page-hero-inner">
        <h1>{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
