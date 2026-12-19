import type { ImageMetadata } from "astro";

// import.meta.glob = import EVERY file matching the pattern, at build time.
// Result: { "../assets/covers/lets-go-brother-sample-pack.png": { default: <image> }, … }
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/covers/*.{png,jpg,jpeg,webp}",
  { eager: true }   // load them all now, not on demand
);

// Return the cover whose file name (without extension) equals the slug, or undefined
export function getCover(slug: string): ImageMetadata | undefined {
  const match = Object.entries(files).find(
    // "…/covers/lets-go-brother-sample-pack.png" → last part → before the dot
    ([path]) => path.split("/").pop()?.split(".")[0] === slug
  );
  return match?.[1].default;   // ?. = only if a match was found
}