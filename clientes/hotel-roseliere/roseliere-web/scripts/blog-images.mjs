// Descarga las ilustraciones del blog listadas en src/content/blog-imagenes.json (slug → URL de Higgsfield),
// las convierte a WebP 1200×800 y las guarda en public/assets/blog/<slug>.webp. Solo baja las que faltan.
// Corre en GitHub Actions antes de cada build (el entorno de trabajo de Claude no tiene acceso al CDN de Higgsfield).
// Las imágenes viven en la rama de deploy; si el CDN deja de servir una URL, el build falla y hay que reemplazarla.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MANIFEST = path.join(ROOT, 'src/content/blog-imagenes.json');
const OUT = path.join(ROOT, 'public/assets/blog');
fs.mkdirSync(OUT, { recursive: true });

const map = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
let nuevas = 0, fallas = 0;
for (const [slug, url] of Object.entries(map)) {
  const dest = path.join(OUT, `${slug}.webp`);
  if (fs.existsSync(dest)) continue;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    await sharp(buf).resize(1200, 800, { fit: 'cover' }).webp({ quality: 80 }).toFile(dest);
    console.log(`[blog-images] ✓ ${slug}`);
    nuevas++;
  } catch (e) {
    console.error(`[blog-images] ✗ ${slug}: ${e.message}`);
    fallas++;
  }
}
console.log(`[blog-images] nuevas: ${nuevas} · fallas: ${fallas}`);
if (fallas) process.exit(1);
