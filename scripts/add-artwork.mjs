import { copyFile, readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const [file, title, category, alt, year = '', description = ''] = process.argv.slice(2);
const extension = extname(file || '').toLowerCase();
if (!file || !title?.trim() || !alt?.trim() || !['Paintings', 'Photography'].includes(category) || !['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(extension) || (year && !/^\d{4}$/.test(year))) {
  console.error('Usage: npm run art:add -- "/path/image.jpg" "Title" "Paintings|Photography" "Descriptive alt text" [YYYY] ["Display description"]');
  process.exit(1);
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const gallery = resolve(root, 'public/gallery');
try {
  const source = await readFile(resolve(file));
  if (source.length > 15 * 1024 * 1024) throw new Error('Please resize the image below 15 MB before importing.');
  const items = JSON.parse(await readFile(resolve(gallery, 'manifest.json'), 'utf8'));
  const slug = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'artwork';
  const name = `${slug}-${randomUUID().slice(0,8)}${extension}`;
  await mkdir(gallery, { recursive: true });
  await copyFile(resolve(file), resolve(gallery, name));
  items.push({ title: title.trim(), category, alt: alt.trim(), year, description: description.trim(), src: `/gallery/${name}` });
  await writeFile(resolve(gallery, 'manifest.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(`Added "${title}". Review /art locally, then commit the image and manifest and deploy to publish.`);
} catch (error) { console.error(error.message); process.exit(1); }
