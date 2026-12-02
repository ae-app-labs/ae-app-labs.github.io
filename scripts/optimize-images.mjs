// Creates resized WebP copies of the raster images in static/img and points
// source references at them. Originals are kept (social previews and external
// links still use them). Safe to re-run: existing up-to-date .webp files are skipped.
//
//   npm run optimize-images
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMG_DIR = 'static/img';
const SRC_DIR = 'src';
const MAX_WIDTH = 1920;
const QUALITY = 80;
const MIN_BYTES = 30 * 1024; // smaller files aren't worth an extra request variant
const MIN_SAVING = 0.2; // only switch references when WebP is at least 20% smaller

async function* walk(dir) {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(full);
		else yield full;
	}
}

const converted = new Map(); // "/img/a/b.png" -> "/img/a/b.webp"
let before = 0;
let after = 0;

for await (const file of walk(IMG_DIR)) {
	if (!/\.(png|jpe?g)$/i.test(file)) continue;
	const { size, mtimeMs } = await stat(file);
	if (size < MIN_BYTES) continue;

	const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
	const existing = await stat(out).catch(() => null);
	if (!existing || existing.mtimeMs < mtimeMs) {
		await sharp(file)
			.resize({ width: MAX_WIDTH, withoutEnlargement: true })
			.webp({ quality: QUALITY })
			.toFile(out);
	}
	const outSize = (await stat(out)).size;
	if (outSize > size * (1 - MIN_SAVING)) continue;

	before += size;
	after += outSize;
	const toUrl = (p) => '/' + path.relative('static', p).split(path.sep).join('/');
	converted.set(toUrl(file), toUrl(out));
}

// Rewrite references in source files. Lines setting a social preview image
// (`image="..."` on SEOMetaTags) keep the original format for compatibility.
let filesChanged = 0;
for await (const file of walk(SRC_DIR)) {
	if (!/\.(svelte|js|scss)$/.test(file)) continue;
	const text = await readFile(file, 'utf8');
	const updated = text
		.split('\n')
		.map((line) => {
			if (/^\s*image=/.test(line)) return line;
			return line.replace(/\/img\/[\w./-]+\.(?:png|jpe?g)(?:\?t=\d+)?/gi, (match) => {
				const clean = match.replace(/\?t=\d+$/, '');
				return converted.get(clean) ?? match;
			});
		})
		.join('\n');
	if (updated !== text) {
		await writeFile(file, updated);
		filesChanged++;
	}
}

const mb = (n) => (n / 1024 / 1024).toFixed(1) + ' MB';
console.log(`${converted.size} images: ${mb(before)} -> ${mb(after)} as WebP; ${filesChanged} source files updated`);
