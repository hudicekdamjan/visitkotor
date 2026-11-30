// Every photograph in one place. To use your own photo: put it in public/photos/ under a NEW file name
// (optimised images are cached per URL), point `src` at it and delete its `credit` (your own photos need none).
// Current files are TRIAL images from Wikimedia Commons under the licences listed, used with attribution.

type Credit = { author: string; license?: string; source?: string };
export type PhotoMeta = { src: string; focus?: string; credit?: Credit };

export const photos = {
  // Photos supplied by the client (Nov 2026). The watermark names Ranko Maraš Photography.
  "hero": { src: "/photos/bay-aerial-maras.jpg", focus: "50% 38%", credit: { author: "Ranko Maraš Photography" } },
  "banner": { src: "/photos/bay-night-maras.jpg", focus: "50% 62%", credit: { author: "Ranko Maraš Photography" } },
  "sea-gate": { src: "/photos/sea-gate.jpg", focus: "50% 60%", credit: { author: "Avishai Teicher", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sea_Gate_in_Kotor_(1).JPG" } },
  "clock-tower": { src: "/photos/clock-tower.jpg", focus: "40% 30%", credit: { author: "Avishai Teicher", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Clock_Tower_in_Kotor.JPG" } },
  "square-of-arms": { src: "/photos/square-of-arms.jpg", focus: "50% 50%", credit: { author: "Ingo Mehling", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_-_Arms_Square_-_North.jpg" } },
  "st-tryphon-cathedral": { src: "/photos/st-tryphon-cathedral.jpg", focus: "50% 40%", credit: { author: "Ad Meskens", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_Cathedral_of_Saint_Tryphon_06.jpg" } },
  "st-tryphon-sketch": { src: "/photos/st-tryphon-sketch.jpg", focus: "50% 40%", credit: { author: "Ad Meskens", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_Cathedral_of_Saint_Tryphon_06.jpg" } }, // sepia copy for the audio-guide background
  "maritime-museum": { src: "/photos/maritime-museum.jpg", focus: "50% 50%", credit: { author: "Milica Buha", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_-_Pomorski_muzej.jpg" } },
  "st-luke-church": { src: "/photos/st-luke-church.jpg", focus: "50% 50%", credit: { author: "Bernard Gagnon", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Church_of_Saint_Luke_in_Kotor_01.jpg" } },
  "st-nicholas-church": { src: "/photos/st-nicholas-church.jpg", focus: "60% 50%", credit: { author: "cat_collector", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Serbian_Orthodox_church_of_St._Nicholas_(20784909953).jpg" } },
  "st-john-fortress": { src: "/photos/fortress-ladder-night.jpg", focus: "50% 40%", credit: { author: "Ranko Maraš Photography" } },
  "our-lady-of-remedy": { src: "/photos/our-lady-of-remedy.jpg", focus: "50% 55%" }, // client photo; credit to confirm
  "old-town": { src: "/photos/old-town.jpg", focus: "50% 45%", credit: { author: "Gzzz", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_old_town_1.jpg" } },
  "old-town-street": { src: "/photos/old-town-street.jpg", focus: "50% 55%", credit: { author: "Jocelyn Erskine-Kellie", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Kotor_Old_Town_(54572042252).jpg" } },
} satisfies Record<string, PhotoMeta>;

export type PhotoKey = keyof typeof photos;
