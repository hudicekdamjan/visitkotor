import { notFound } from "next/navigation";
import { hasLocale, getDict } from "@/lib/i18n";
import { PARTNER_EMAIL, partners } from "@/content/partners";
import { Photo } from "@/components/Photo";
import { PartnersSection } from "@/components/Partners";
import { PartnerForm } from "@/components/PartnerForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/partners">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const p = getDict(lang).partners;
  return { title: p.pageTitle, description: p.pageLead };
}

export default async function PartnersPage({ params }: PageProps<"/[lang]/partners">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const p = t.partners;

  return (
    <>
      <section className="partner-hero">
        <Photo id="banner" alt="" priority className="partner-hero-img" />
        <div className="partner-hero-shade" />
        <div className="partner-hero-inner">
          <h1>{p.pageTitle}</h1>
          <p className="lead">{p.pageLead}</p>
          <a className="btn-ref btn-ref-gold" href="#apply">{p.formTitle}</a>
        </div>
      </section>

      <section className="section">
        <h2>{p.whyTitle}</h2>
        <ul className="why-grid">
          {p.why.map(([title, body], i) => (
            <li key={title}>
              <span className="why-num">{String(i + 1).padStart(2, "0")}</span>
              <strong>{title}</strong>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>{p.whoTitle}</h2>
        <ul className="who">
          {Object.values(p.types).map((label) => <li key={label}>{label}</li>)}
        </ul>
      </section>

      {partners.length > 0 && <PartnersSection lang={lang} t={t} />}

      <section id="apply" className="apply">
        <div className="apply-intro">
          <h2>{p.formTitle}</h2>
          <p className="lead">{p.formLead}</p>
          <a className="apply-mail" href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a>
        </div>
        <div className="apply-card">
          <PartnerForm to={PARTNER_EMAIL} t={p} types={p.types} />
        </div>
      </section>
    </>
  );
}
