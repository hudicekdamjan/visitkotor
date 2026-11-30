import type { Locale } from "@/lib/i18n";
import type { PhotoKey } from "./photos";

// shortcut: content lives here until Payload CMS lands (Phase 5/7); same shape will come from the DB.
// All historical text below is a DRAFT awaiting editorial (historian) review.
// Coordinates come from OpenStreetMap (Nov 2026), except where marked as estimated.

type T = Record<Locale, string>;

export type Category = "gate" | "square" | "church" | "museum" | "landmark" | "fortress";

export type Place = {
  slug: string;
  category: Category;
  name: T;
  summary: T;
  history: T;
  visitMinutes: number;
  coords: [lat: number, lng: number];
  year?: string;
  audio?: Partial<Record<Locale, string>>;
  photo?: PhotoKey;
};

export type Difficulty = "easy" | "moderate" | "hard";

export type Tour = {
  slug: string;
  name: T;
  description: T;
  stops: string[]; // place slugs, in walking order
  durationMinutes: number;
  distanceKm: number;
  priceEur: number; // shown now; actually charged once payments go live (Phase 6)
  difficulty: Difficulty;
  climbM: number; // total ascent in metres
  photo?: PhotoKey;
};

export const places: Place[] = [
  {
    slug: "sea-gate",
    photo: "sea-gate",
    category: "gate",
    year: "1555",
    name: { en: "Sea Gate", me: "Vrata od mora" },
    summary: {
      en: "The main entrance to the Old Town, built under Venetian rule.",
      me: "Glavni ulaz u Stari grad, podignut u doba mletačke vlasti.",
    },
    history: {
      en: "Built in 1555, the Sea Gate once opened directly onto the water. Above the arch you can still see traces of the Venetian lion, alongside the date of the city's liberation on 21 November 1944. Every walk through Kotor begins here.",
      me: "Podignuta 1555. godine, Vrata od mora nekada su se otvarala direktno prema vodi. Iznad luka i danas se vide tragovi mletačkog lava, uz datum oslobođenja grada, 21. novembar 1944. Svaka šetnja Kotorom počinje ovdje.",
    },
    visitMinutes: 5,
    coords: [42.42474, 18.7697],
    // shortcut: test narration from the built-in Windows voice; replace with the professional/AI recording.
    audio: { en: "/audio/en/sea-gate.wav" },
  },
  {
    slug: "square-of-arms",
    photo: "square-of-arms",
    category: "square",
    name: { en: "Square of Arms", me: "Trg od oružja" },
    summary: {
      en: "The largest square in the Old Town, once home to the Venetian arsenal.",
      me: "Najveći trg Starog grada, nekada sjedište mletačkog arsenala.",
    },
    history: {
      en: "Named after the weapons once made and stored here, the Square of Arms is the town's living room. The Rector's Palace and the Venetian arsenal framed it, and today its cafés are the first stop for most visitors.",
      me: "Ime je dobio po oružju koje se ovdje izrađivalo i čuvalo. Trg od oružja je dnevna soba grada. Okruživali su ga Kneževa palata i mletački arsenal, a danas su njegove kafane prva stanica većine posjetilaca.",
    },
    visitMinutes: 10,
    coords: [42.42496, 18.77002],
  },
  {
    slug: "clock-tower",
    photo: "clock-tower",
    category: "landmark",
    year: "1602",
    name: { en: "Clock Tower", me: "Sahat kula" },
    summary: {
      en: "A 17th-century tower that leans slightly after centuries of earthquakes.",
      me: "Kula iz 17. vijeka koja se blago nagnula nakon vjekova zemljotresa.",
    },
    history: {
      en: "Built in 1602, the Clock Tower faces the Sea Gate. In front of it stands the stone pillar of shame, where wrongdoers were once displayed to the public. Look closely: the tower leans slightly, a reminder of the earthquakes Kotor has survived.",
      me: "Podignuta 1602. godine, Sahat kula gleda prema Vratima od mora. Ispred nje stoji kameni stub srama, pranger, kod kojeg su se nekada javno izlagali prestupnici. Pogledajte pažljivo: kula je blago nagnuta, podsjetnik na zemljotrese koje je Kotor preživio.",
    },
    visitMinutes: 5,
    coords: [42.42484, 18.76992], // estimated: not tagged in OSM, verify on site
  },
  {
    slug: "st-tryphon-cathedral",
    photo: "st-tryphon-cathedral",
    category: "church",
    year: "1166",
    name: { en: "St. Tryphon Cathedral", me: "Katedrala Svetog Tripuna" },
    summary: {
      en: "Kotor's Romanesque cathedral, consecrated in 1166.",
      me: "Romanička katedrala Kotora, osveštana 1166. godine.",
    },
    history: {
      en: "Consecrated in 1166 and dedicated to the city's patron saint, the cathedral was rebuilt after the earthquakes of 1667 and 1979. Its two towers, finished in different centuries, are not identical. Inside, look for the 14th-century frescoes and the silver relief above the altar.",
      me: "Osveštana 1166. godine i posvećena zaštitniku grada, katedrala je obnavljana nakon zemljotresa 1667. i 1979. Njena dva zvonika, završena u različitim vjekovima, nisu identična. Unutra potražite freske iz 14. vijeka i srebrnu palu iznad oltara.",
    },
    visitMinutes: 20,
    coords: [42.42417, 18.77154],
  },
  {
    slug: "maritime-museum",
    photo: "maritime-museum",
    category: "museum",
    name: { en: "Maritime Museum", me: "Pomorski muzej" },
    summary: {
      en: "The seafaring story of Boka, told in an 18th-century Baroque palace.",
      me: "Pomorska priča Boke, ispričana u baroknoj palati iz 18. vijeka.",
    },
    history: {
      en: "Housed in the Grgurina Palace, the museum tells the story of the Boka sailors: ship models, navigation instruments, portraits of captains and the traditions of the Bokelj Navy, one of the oldest maritime organisations in the world.",
      me: "Smješten u palati Grgurina, muzej priča priču o bokeljskim pomorcima: modeli brodova, navigacioni instrumenti, portreti kapetana i tradicija Bokeljske mornarice, jedne od najstarijih pomorskih organizacija na svijetu.",
    },
    visitMinutes: 40,
    coords: [42.42504, 18.77139],
  },
  {
    slug: "st-luke-church",
    photo: "st-luke-church",
    category: "church",
    year: "1195",
    name: { en: "St. Luke's Church", me: "Crkva Svetog Luke" },
    summary: {
      en: "A small church from 1195 that once served both Catholics and Orthodox.",
      me: "Mala crkva iz 1195. koja je služila i katolicima i pravoslavnima.",
    },
    history: {
      en: "Built in 1195, St. Luke's is one of the oldest buildings in the town. For more than a century it held both a Catholic and an Orthodox altar, a quiet symbol of how Kotor's communities lived side by side.",
      me: "Podignuta 1195. godine, crkva Svetog Luke jedna je od najstarijih građevina u gradu. Više od jednog vijeka u njoj su stajali i katolički i pravoslavni oltar, tihi simbol suživota kotorskih zajednica.",
    },
    visitMinutes: 10,
    coords: [42.42549, 18.7712],
  },
  {
    slug: "st-nicholas-church",
    photo: "st-nicholas-church",
    category: "church",
    year: "1909",
    name: { en: "St. Nicholas Church", me: "Crkva Svetog Nikole" },
    summary: {
      en: "The Orthodox church on St. Luke's Square, completed in 1909.",
      me: "Pravoslavna crkva na Trgu Svetog Luke, završena 1909. godine.",
    },
    history: {
      en: "Completed in 1909 on the site of an earlier church destroyed by fire, St. Nicholas is the main Orthodox church of the Old Town. Its twin towers and dark iconostasis contrast with the Romanesque stone of the square around it.",
      me: "Završena 1909. godine na mjestu ranije crkve koju je uništio požar, crkva Svetog Nikole glavna je pravoslavna crkva Starog grada. Njeni zvonici i tamni ikonostas u kontrastu su sa romaničkim kamenom trga oko nje.",
    },
    visitMinutes: 10,
    coords: [42.42579, 18.77089],
  },
  {
    slug: "north-gate",
    category: "gate",
    year: "1540",
    name: { en: "North Gate", me: "Sjeverna vrata" },
    summary: {
      en: "The river gate, built to mark the defeat of Barbarossa's siege.",
      me: "Vrata prema rijeci, podignuta u spomen na odbranu od Barbarose.",
    },
    history: {
      en: "Built in 1540, the North Gate commemorates the town's defence against the Ottoman admiral Barbarossa a year earlier. It opens onto the Škurda river and the bridge leading out of the walls.",
      me: "Podignuta 1540. godine, Sjeverna vrata obilježavaju odbranu grada od osmanskog admirala Barbarose godinu ranije. Otvaraju se prema rijeci Škurdi i mostu koji vodi van zidina.",
    },
    visitMinutes: 5,
    coords: [42.42625, 18.77216],
  },
  {
    slug: "our-lady-of-remedy",
    photo: "our-lady-of-remedy",
    category: "church",
    year: "1518",
    name: { en: "Church of Our Lady of Remedy", me: "Crkva Gospe od Zdravlja" },
    summary: {
      en: "A small church halfway up the walls, with the first great view of the bay.",
      me: "Mala crkva na pola puta uz zidine, sa prvim velikim pogledom na zaliv.",
    },
    history: {
      en: "Built in 1518 as a votive church after a plague, Our Lady of Remedy sits halfway up the climb to the fortress. Most people stop here to catch their breath and take in the rooftops of the Old Town below.",
      me: "Podignuta 1518. godine kao zavjetna crkva nakon kuge, Gospa od Zdravlja nalazi se na pola puta do tvrđave. Većina ovdje zastane da predahne i pogleda krovove Starog grada ispod sebe.",
    },
    visitMinutes: 10,
    coords: [42.42427, 18.77326],
  },
  {
    slug: "st-john-fortress",
    photo: "st-john-fortress",
    category: "fortress",
    name: { en: "St. John Fortress", me: "Tvrđava Svetog Ivana" },
    summary: {
      en: "The fortress at the top of the city walls, about 260 m above the sea.",
      me: "Tvrđava na vrhu gradskih zidina, oko 260 m iznad mora.",
    },
    history: {
      en: "Kotor's walls run for about 4.5 km up the mountain behind the town, and the fortress of St. John crowns them. The climb has well over a thousand steps. Go early or late in the day, bring water, and the view over the Bay of Kotor is your reward.",
      me: "Kotorske zidine protežu se oko 4,5 km uz planinu iza grada, a tvrđava Svetog Ivana je njihov vrh. Uspon ima više od hiljadu stepenika. Krenite rano ili kasno, ponesite vodu, a nagrada je pogled na Bokokotorski zaliv.",
    },
    visitMinutes: 90,
    coords: [42.4221, 18.77485],
  },
];

export const tours: Tour[] = [
  {
    slug: "old-town-walk",
    photo: "old-town-street",
    name: { en: "Old Town Walk", me: "Šetnja Starim gradom" },
    description: {
      en: "Eight stops through the squares, churches and gates of Kotor's Old Town. Flat, unhurried and perfect for your first hours in the city.",
      me: "Osam stanica kroz trgove, crkve i kapije kotorskog Starog grada. Ravno, bez žurbe i savršeno za prve sate u gradu.",
    },
    stops: [
      "sea-gate",
      "square-of-arms",
      "clock-tower",
      "st-tryphon-cathedral",
      "maritime-museum",
      "st-luke-church",
      "st-nicholas-church",
      "north-gate",
    ],
    durationMinutes: 75,
    distanceKm: 1.2,
    difficulty: "easy",
    climbM: 0,
    priceEur: 2,
  },
  {
    slug: "walls-and-fortress",
    photo: "st-john-fortress",
    name: { en: "City Walls & St. John Fortress", me: "Zidine i tvrđava Sv. Ivana" },
    description: {
      en: "The climb above the rooftops to the fortress of St. John. Steep and rewarding: wear good shoes and bring water.",
      me: "Uspon iznad krovova do tvrđave Svetog Ivana. Strmo, ali vrijedno: obujte dobru obuću i ponesite vodu.",
    },
    stops: ["north-gate", "our-lady-of-remedy", "st-john-fortress"],
    durationMinutes: 120,
    distanceKm: 1.8,
    difficulty: "hard",
    climbM: 260,
    priceEur: 2,
  },
];

export const getPlace = (slug: string) => places.find((p) => p.slug === slug);
export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
export const toursWithPlace = (slug: string) => tours.filter((t) => t.stops.includes(slug));
