import type { Locale } from "@/lib/i18n";

// Partners shown on the site. Add one entry per partner; logos go in public/partners/.
// Example:
// { slug: "hotel-x", name: "Hotel X", type: "hotel", tier: "featured", url: "https://…", logo: "/partners/hotel-x.png",
//   blurb: { en: "Boutique hotel inside the Old Town walls.", me: "Butik hotel unutar zidina Starog grada." } },

export type PartnerType = "hotel" | "apartments" | "restaurant" | "tours" | "shop" | "other";
export type Tier = "basic" | "featured" | "premium";

export type Partner = {
  slug: string;
  name: string;
  type: PartnerType;
  tier: Tier;
  url: string;
  logo?: string;
  blurb: Record<Locale, string>;
};

export const partners: Partner[] = [];

// Where partnership enquiries go. shortcut: mailto until a mail service is set up; confirm this inbox exists.
export const PARTNER_EMAIL = "partners@visitkotor.com";
