import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { Photo } from "@/components/Photo";

// not-found receives no params, so it is shown in English (the default locale).
export default function NotFound() {
  const t = getDict("en").pages;
  return (
    <section className="page-hero not-found">
      <Photo id="old-town-street" alt="" priority className="page-hero-img" />
      <div className="page-hero-shade" />
      <div className="page-hero-inner">
        <h1>{t.notFoundTitle}</h1>
        <p className="page-hero-lead">{t.notFoundLead}</p>
        <Link className="btn-ref btn-ref-gold" href="/">{t.backHome}</Link>
      </div>
    </section>
  );
}
