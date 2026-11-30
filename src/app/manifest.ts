import type { MetadataRoute } from "next";

// Makes the site installable as an app (Add to Home Screen / Install app).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Visit Kotor — Audio Guide",
    short_name: "Visit Kotor",
    start_url: "/",
    display: "standalone",
    background_color: "#14233a",
    theme_color: "#14233a",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
