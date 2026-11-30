import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Category } from "@/content/data";

const sea = { stroke: "var(--logo-sea, #5f8fb4)" };
// The client's logo redrawn as vector art (same mountains, sea and old town), so it is sharp at every size.
// Text uses the page fonts; colours: currentColor for "visit"/".me", CSS vars --logo-mountain / --logo-sea.
export function LogoArt({ className }: { className?: string }) {
  return (
    <svg className={`logo-art ${className ?? ""}`} viewBox="0 0 600 270" role="img" aria-label="visitkotor.me — Discover. Experience. Enjoy.">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M84 108C124 86 160 58 196 34c16 12 34 28 52 42 16-24 32-46 50-64 22 22 46 42 72 60" stroke="var(--logo-mountain, #2c3e5c)" strokeWidth="5" />
        <path d="M124 102c26-18 50-36 72-52 10 8 20 16 30 24" stroke="var(--logo-mountain, #2c3e5c)" strokeWidth="2" opacity=".5" />
        <g {...sea}>
          <path d="M100 112q15-7 30 0t30 0 30 0M210 110q15-7 30 0t30 0 30 0 30 0" strokeWidth="3.5" />
          <path d="M140 126q15-7 30 0t30 0M248 124q15-7 30 0t30 0 30 0 30 0 30 0" strokeWidth="3" opacity=".8" />
          <path d="M200 140q15-6 30 0t30 0 30 0M326 138q15-6 30 0t30 0 30 0" strokeWidth="2.5" opacity=".55" />
        </g>
        <path
          d="M268 98c50-8 92-10 132-10M334 90V76h16l8-8 8 8v14M380 88V44h18v44M377 44h24M382 44c0-16 14-16 14 0M389 28V18M386 56v8M392 56v8M398 74h16v-8h14v12h10v16h14v14h12l18 22M400 88c20 4 36 10 46 16"
          stroke="#c49a5a"
          strokeWidth="3"
        />
      </g>
      <text x="300" y="218" textAnchor="middle" fontFamily="var(--display)" fontSize="96" fontWeight="500" letterSpacing="-1">
        <tspan fill="currentColor">visit</tspan>
        <tspan fill="#c49a5a">kotor</tspan>
        <tspan fill="currentColor">.me</tspan>
      </text>
      <text x="300" y="256" textAnchor="middle" fontFamily="var(--sans)" fontSize="14" fontWeight="600" letterSpacing="7.5" fill="currentColor" opacity=".75">
        DISCOVER. EXPERIENCE. ENJOY.
      </text>
    </svg>
  );
}

export function Logo({ lang, className }: { lang: Locale; className?: string }) {
  return (
    <Link href={`/${lang}`} className={`logo ${className ?? ""}`}>
      <LogoArt />
    </Link>
  );
}

const icons = {
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  headphones: "M4 15v-3a8 8 0 0 1 16 0v3M4 15a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2v-3Zm16 0a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2v-3Z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14",
  walk: "M13 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-3 18 2-7 3 3v4m-5-9 1-4 4 2 2 3M9 9l-2 4",
  close: "M6 6l12 12M18 6 6 18",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z",
} as const;

export function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="icon">
      <path d={icons[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const categoryGlyph: Record<Category, string> = {
    gate: "M6 21V10a6 6 0 0 1 12 0v11M3 21h18M9 21v-8a3 3 0 0 1 6 0v8",
    square: "M3 18h18M5 18v-6h14v6M8 12V9h8v3M12 9V5",
    church: "M12 2v4m-2-2h4M7 21V10l5-4 5 4v11M3 21h18M10 21v-4a2 2 0 0 1 4 0v4",
    museum: "M3 9l9-5 9 5M5 9v9m4-9v9m6-9v9m4-9v9M3 21h18",
    landmark: "M9 21V7l3-4 3 4v14M7 21h10M12 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    fortress: "M3 21V9h3v2h3V9h3v2h3V9h3v2h3v10M3 21h18M10 21v-4h4v4",
};

// Honest image slot until licensed photography arrives: never a fake or AI-generated "photo" of a real monument.
export function PhotoSlot({ category, label, tall }: { category: Category; label: string; tall?: boolean }) {
  return (
    <div className={`photo-slot${tall ? " tall" : ""}`}>
      <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
        <path d={categoryGlyph[category]} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

// Three-step difficulty meter: filled bars + label, coloured by level.
export function Difficulty({ level, label }: { level: "easy" | "moderate" | "hard"; label: string }) {
  const filled = { easy: 1, moderate: 2, hard: 3 }[level];
  return (
    <span className={`difficulty diff-${level}`}>
      <span className="diff-bars" aria-hidden="true">
        {[1, 2, 3].map((n) => <i key={n} className={n <= filled ? "on" : undefined} />)}
      </span>
      {label}
    </span>
  );
}
