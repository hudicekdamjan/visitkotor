import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { tours } from "@/content/data";

// The paywall stays OFF until Monri goes live: then set PAYWALL=on and a long random ACCESS_SECRET.
// Off: every story and audio is open. On: a place opens only if the visitor owns a tour that stops there.
export const paywallOn = process.env.PAYWALL === "on";
export const ACCESS_COOKIE = "vk_access";
const DAYS = 30;

function sign(body: string) {
  const secret = process.env.ACCESS_SECRET;
  if (!secret) throw new Error("ACCESS_SECRET must be set when PAYWALL=on");
  return createHmac("sha256", secret).update(body).digest("base64url");
}

// Token = "<tour,tour>.<expiry ms>.<hmac>". Tour slugs contain no dots or commas.
export function makeToken(tourSlugs: string[]) {
  const body = `${tourSlugs.join(",")}.${Date.now() + DAYS * 864e5}`;
  return `${body}.${sign(body)}`;
}

export function readToken(token: string | undefined): string[] {
  if (!token) return [];
  const cut = token.lastIndexOf(".");
  const body = token.slice(0, cut);
  const got = Buffer.from(token.slice(cut + 1));
  const want = Buffer.from(sign(body));
  if (cut < 0 || got.length !== want.length || !timingSafeEqual(got, want)) return [];
  const [list, exp] = body.split(".");
  return Number(exp) > Date.now() ? list.split(",").filter(Boolean) : [];
}

export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: DAYS * 86400 };

export async function ownedTours(): Promise<string[]> {
  if (!paywallOn) return tours.map((t) => t.slug);
  return readToken((await cookies()).get(ACCESS_COOKIE)?.value);
}

// Slugs of the places whose story and audio this visitor may open.
export async function openPlaces(): Promise<Set<string>> {
  const owned = await ownedTours();
  return new Set(tours.filter((t) => owned.includes(t.slug)).flatMap((t) => t.stops));
}
