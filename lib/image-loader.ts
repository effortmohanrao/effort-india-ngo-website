"use client";

// next/image loader for Cloudflare Image Transformations (turned on for effortindia.org, 12 Dec 2026).
// Every photo is resized/converted (WebP/AVIF) by Cloudflare at /cdn-cgi/image/... and the result is kept in
// Cloudflare's cache worldwide, so after the first view a photo loads straight from the nearest data centre.
export default function cloudflareLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV === "development") {
    // Local `next dev` has no /cdn-cgi/image — load the original.
    return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  }
  const options = [`width=${width}`, `quality=${quality ?? 75}`, "format=auto", "fit=scale-down"].join(",");
  const source = src.startsWith("/") ? src.slice(1) : src;
  return `/cdn-cgi/image/${options}/${source}`;
}
