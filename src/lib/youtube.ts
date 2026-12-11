// Turn any YouTube link into its video ID, or null if it isn't one.
// Works for youtu.be/ID?si=…, youtube.com/watch?v=ID and /shorts/ID
export function getVideoId(link: string): string | null {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (url.hostname === "youtu.be") return url.pathname.slice(1) || null;
    if (url.pathname.startsWith("/shorts/")) return url.pathname.split("/")[2] || null;
    return url.searchParams.get("v");
  } catch {
    return null;
  }
}

// YouTube serves thumbnails at a fixed address per video
export function thumbnail(id: string, quality = "hqdefault"): string {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}