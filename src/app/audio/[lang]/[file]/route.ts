import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { places } from "@/content/data";
import { openPlaces } from "@/lib/access";

// Audio lives in /media (not /public) so it can be locked. Only files listed in content/data.ts are served,
// which also rules out path tricks. Range support keeps seeking working in Safari and iOS.
export async function GET(req: Request, { params }: RouteContext<"/audio/[lang]/[file]">) {
  const { lang, file } = await params;
  const url = `/audio/${lang}/${file}`;
  const place = places.find((p) => Object.values(p.audio ?? {}).includes(url));
  if (!place) return new Response("Not found", { status: 404 });
  if (!(await openPlaces()).has(place.slug)) return new Response("Locked", { status: 403 });

  // shortcut: whole file read into memory; stream from Cloudflare R2 once audio moves there.
  const data = await readFile(join(process.cwd(), "media", "audio", lang, file));
  const headers = {
    "Content-Type": file.endsWith(".mp3") ? "audio/mpeg" : file.endsWith(".m4a") ? "audio/mp4" : "audio/wav",
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=86400",
  };
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") ?? "");
  if (!m) return new Response(new Uint8Array(data), { headers: { ...headers, "Content-Length": String(data.length) } });

  const size = data.length;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(new Uint8Array(data.subarray(start, end + 1)), {
    status: 206,
    headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
  });
}
