// Fotos adicionales de habitaciones (baños y otros ángulos) tomadas de la carpeta de Drive de Felipe
// ("Fotografías/2025") y mejoradas con IA en Higgsfield (escalado 2K). El manifiesto
// src/content/fotos-habitaciones.json asocia nombre → URL; este script las baja en GitHub Actions y crea
// public/assets/media/fotos/<nombre>-{960,1600,2560}.webp, igual que el resto de fotos del sitio (ver src/data/media.ts).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MANIFEST = path.join(ROOT, 'src/content/fotos-habitaciones.json');
const OUT = path.join(ROOT, 'public/assets/media/fotos');
fs.mkdirSync(OUT, { recursive: true });

const map = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
let nuevas = 0, fallas = 0;
for (const [name, url] of Object.entries(map)) {
  if ([960, 1600, 2560].every((w) => fs.existsSync(path.join(OUT, `${name}-${w}.webp`)))) continue;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    for (const w of [960, 1600, 2560]) {
      await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 1600 ? 76 : 80 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    }
    console.log(`[room-photos] ✓ ${name}`);
    nuevas++;
  } catch (e) {
    console.error(`[room-photos] ✗ ${name}: ${e.message}`);
    fallas++;
  }
}
console.log(`[room-photos] nuevas: ${nuevas} · fallas: ${fallas}`);
if (fallas) process.exit(1);
