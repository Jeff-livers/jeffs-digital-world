// Every upload is also served as-is at /media/<file name>, like before images moved
// to src/assets/media: PDFs and other downloads in Action links keep working.
// Pages show the smaller WebP copies made by Img.astro instead.
import { readdir, readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';

const DIR = 'src/assets/media';

export async function getStaticPaths() {
  const files = (await readdir(DIR)).filter((f) => !f.startsWith('.'));
  return files.map((file) => ({ params: { file } }));
}

export const GET: APIRoute = async ({ params }) => new Response(await readFile(`${DIR}/${params.file}`));
