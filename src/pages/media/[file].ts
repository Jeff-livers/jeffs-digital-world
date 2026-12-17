// Every upload is also served as-is at /media/<file name>, like before images moved
// to src/assets/media: PDFs and other downloads in Action links keep working.
// Pages show the smaller WebP copies made by Img.astro instead.
import { readdir, readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';

const DIR = 'src/assets/media';

export async function getStaticPaths() {
  // Files only (a folder here would break the build), hidden files skipped.
  // The real name travels in props: Astro URL-encodes params, so "#" or "?" in a
  // name would otherwise point at a file that doesn't exist.
  const files = (await readdir(DIR, { withFileTypes: true }))
    .filter((f) => f.isFile() && !f.name.startsWith('.'));
  return files.map((f) => ({ params: { file: f.name }, props: { name: f.name } }));
}

export const GET: APIRoute = async ({ props }) => new Response(await readFile(`${DIR}/${props.name}`));
