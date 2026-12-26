// Prüft, ob das Spiel zu jedem Lied aus songs.js einen Ausschnitt findet (etwa 4 Minuten).
// Lieder, die Deezer nicht hat, sucht es bei iTunes und schreibt sie fest in previews.js,
// weil iPhones die iTunes-Suche nicht live benutzen können.
// Aufruf: node tools/previews.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const load = (file, name) => new Function('window', `${readFileSync(new URL(file, root), 'utf8')};return ${name}`)({});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function request(url) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url.replace('output=jsonp&', '')).catch(() => null);
    const data = response?.ok ? await response.json() : null;
    if (data && !data.error) return data;
    if (attempt === 12) throw new Error(`Keine Antwort von ${new URL(url).host} (${response?.status ?? 'kein Netz'})`);
    // Deezer erlaubt 50 Suchen in 5 Sekunden, Apple etwa 20 pro Minute.
    await sleep(url.includes('deezer') ? 3000 : 30000);
  }
}

const songs = load('songs.js', 'SONGS');
const music = load('music.js', 'createMusic')(request);

const missing = [];
const queue = [...songs];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const song = queue.shift();
    const [hit] = await Promise.all([music.deezer(song), sleep(900)]);
    if (!hit) missing.push(song);
  }
}));

const previews = {};
for (const song of missing) {
  const hit = await music.itunes(song);
  if (hit) previews[song.id] = [hit.preview, hit.cover];
  else console.log(`FEHLT  ${song.year}|${song.artist}|${song.title}`);
}
const lines = Object.entries(previews).map(([id, media]) => `  ${JSON.stringify(id)}: ${JSON.stringify(media)},\n`);
writeFileSync(new URL('previews.js', root),
  `// Wird von tools/previews.mjs erzeugt: Lieder, die Deezer nicht hat -> [Ausschnitt, Cover].\nconst PREVIEWS = {\n${lines.join('')}};\n`);
console.log(`${songs.length} Lieder: ${songs.length - missing.length} bei Deezer, ${lines.length} bei iTunes.`);
