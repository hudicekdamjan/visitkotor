import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, type Locale } from "@/lib/i18n";

// Speakers of the regional languages (Serbian, Bosnian, Croatian, Montenegrin) get the Montenegrin version.
const map: Record<string, Locale> = { en: "en", me: "me", cnr: "me", sr: "me", bs: "me", hr: "me", sh: "me" };

export function proxy(req: NextRequest) {
  const tags = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((p) => p.split(";")[0].trim().toLowerCase().split("-")[0]);
  const locale = tags.map((t) => map[t]).find(Boolean) ?? defaultLocale;
  return NextResponse.redirect(new URL(`/${locale}`, req.url));
}

export const config = { matcher: ["/"] };
