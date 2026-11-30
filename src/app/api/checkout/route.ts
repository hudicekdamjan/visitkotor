import { NextResponse, type NextRequest } from "next/server";
import { getTour } from "@/content/data";
import { hasLocale } from "@/lib/i18n";
import { ACCESS_COOKIE, cookieOptions, makeToken, readToken } from "@/lib/access";

// shortcut: no payment provider yet. In development this grants the tour at once so the lock can be tested.
// Phase 6 (Monri): redirect to Monri here, and grant access in Monri's success callback with the same cookie.
export async function GET(req: NextRequest) {
  const tour = getTour(req.nextUrl.searchParams.get("tour") ?? "");
  const lang = req.nextUrl.searchParams.get("lang") ?? "";
  if (!tour || !hasLocale(lang)) return new NextResponse("Unknown tour", { status: 404 });
  if (process.env.NODE_ENV === "production") return new NextResponse("Payments are not live yet", { status: 501 });

  const owned = new Set([...readToken(req.cookies.get(ACCESS_COOKIE)?.value), tour.slug]);
  const res = NextResponse.redirect(new URL(`/${lang}/tours/${tour.slug}`, req.url));
  res.cookies.set(ACCESS_COOKIE, makeToken([...owned]), cookieOptions);
  return res;
}
