// Paywall self-check against a running server started with PAYWALL=on ACCESS_SECRET=<secret>.
// usage: node scripts/paywall-check.mjs http://localhost:3100 <secret>
import { createHmac } from "node:crypto";
import assert from "node:assert/strict";

const [base, secret] = process.argv.slice(2);
const token = (tours, exp = Date.now() + 864e5) => {
  const body = `${tours.join(",")}.${exp}`;
  return `${body}.${createHmac("sha256", secret).update(body).digest("base64url")}`;
};
const get = (path, cookie, headers = {}) =>
  fetch(base + path, { redirect: "manual", headers: { ...headers, ...(cookie ? { cookie: `vk_access=${cookie}` } : {}) } });
const STORY = "Built in 1555"; // first words of the Sea Gate story

// No purchase: story, audio and map data stay hidden.
let html = await (await get("/en/places/sea-gate")).text();
assert(html.includes("lock-card"), "locked page shows the lock card");
assert(!html.includes(STORY), "locked page must not contain the story (page or map data)");
assert.equal((await get("/audio/en/sea-gate.wav")).status, 403, "locked audio is refused");

// Forged and expired tokens unlock nothing.
assert.equal((await get("/audio/en/sea-gate.wav", token(["old-town-walk"]).replace(/.$/, "x"))).status, 403, "forged token");
assert.equal((await get("/audio/en/sea-gate.wav", token(["old-town-walk"], Date.now() - 1))).status, 403, "expired token");

// Owning a different tour does not open this place.
assert.equal((await get("/audio/en/sea-gate.wav", token(["walls-and-fortress"]))).status, 403, "other tour");

// Owning the tour opens story and audio, with byte ranges for seeking.
const ok = token(["old-town-walk"]);
html = await (await get("/en/places/sea-gate", ok)).text();
assert(html.includes(STORY) && !html.includes("lock-card"), "owned tour shows the story");
const full = await get("/audio/en/sea-gate.wav", ok);
assert.equal(full.status, 200);
const part = await get("/audio/en/sea-gate.wav", ok, { range: "bytes=0-99" });
assert.equal(part.status, 206);
assert.equal((await part.arrayBuffer()).byteLength, 100);

// Unknown files and path tricks are 404, and checkout refuses until Monri is wired.
assert.equal((await get("/audio/en/..%2F..%2Fpackage.json", ok)).status, 404);
assert.equal((await get("/api/checkout?tour=old-town-walk&lang=en")).status, 501);

console.log("paywall check: all passed");
