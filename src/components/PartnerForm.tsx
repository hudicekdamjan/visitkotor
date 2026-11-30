"use client";
type Labels = {
  fName: string; fBusiness: string; fType: string; fEmail: string; fPhone: string; fMessage: string;
  fSubmit: string; fNote: string; mailSubject: string;
};

// Opens the visitor's mail app with a filled-in enquiry. No server or mail service needed yet.
export function PartnerForm({ to, t, types }: { to: string; t: Labels; types: Record<string, string> }) {
  return (
    <form
      className="partner-form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "").trim();
        const body = [
          `${t.fName}: ${v("name")}`,
          `${t.fBusiness}: ${v("business")}`,
          `${t.fType}: ${types[v("type")] ?? v("type")}`,
          `${t.fEmail}: ${v("email")}`,
          v("phone") ? `${t.fPhone}: ${v("phone")}` : null,
          "",
          v("message"),
        ].filter((l) => l !== null).join("\n");
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(`${t.mailSubject} — ${v("business")}`)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <label>{t.fName}<input name="name" required autoComplete="name" /></label>
      <label>{t.fBusiness}<input name="business" required autoComplete="organization" /></label>
      <label>{t.fEmail}<input name="email" type="email" required autoComplete="email" /></label>
      <label>{t.fPhone}<input name="phone" type="tel" autoComplete="tel" /></label>
      <label className="full">
        {t.fType}
        <select name="type" defaultValue="hotel">
          {Object.entries(types).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </label>
      <label className="full">{t.fMessage}<textarea name="message" rows={4} /></label>
      <div className="full">
        <button type="submit" className="btn-ref btn-ref-gold">{t.fSubmit}</button>
        <p className="fine">{t.fNote}</p>
      </div>
    </form>
  );
}
