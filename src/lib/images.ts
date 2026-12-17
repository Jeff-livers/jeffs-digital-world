// Uploaded images live in src/assets/media (Pages CMS saves them there), so Astro can
// make small WebP copies of them at build time. Entries still say `/media/<file name>`;
// this file turns that path into the image Astro knows about.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>(
  '../assets/media/*.{jpg,jpeg,png,gif,webp,JPG,JPEG,PNG,GIF,WEBP}',
  { eager: true, import: 'default' },
);

const byPath = new Map(Object.entries(files).map(([file, img]) => [`/media/${file.split('/').pop()}`, img]));

// The uploaded image for a `/media/...` path, or undefined if there's no such file.
export const mediaImage = (path: string): ImageMetadata | undefined =>
  byPath.get(path) ?? byPath.get(safeDecode(path));

function safeDecode(path: string) {
  try { return decodeURI(path); } catch { return path; }
}
