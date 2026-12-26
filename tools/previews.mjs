// Sucht zu allen Liedern aus songs.js den Ausschnitt bei iTunes und schreibt previews.js.
// Aufruf: node tools/previews.mjs          nur neue Lieder nachtragen
//         node tools/previews.mjs --all    alles neu suchen
// Meldet Lieder, die iTunes nicht kennt oder deren Jahr abweicht. iTunes nennt oft das
// Jahr einer Neuauflage: Nur ein FRÜHERES Jahr als in songs.js ist wirklich verdächtig.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const load = (file, name) => new Function('window', `${readFileSync(new URL(file, root), 'utf8')};return ${name}`)({});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Apple drosselt ab etwa 20 Suchen pro Minute, dann wartet das Skript.
const PAUSE = 3000;

let results = [];
async function request(url) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return response.json().then((data) => { results = data.results; return data; });
    if (attempt === 12) throw new Error(`iTunes antwortet nicht (${response?.status ?? 'kein Netz'})`);
    await sleep(30000);
  }
}

const songs = load('songs.js', 'SONGS');
const music = load('music.js', 'createMusic')(request);
const previews = process.argv.includes('--all') ? {} : load('previews.js', 'PREVIEWS');
const save = () => {
  const lines = songs.filter((s) => previews[s.id])
    .map((s) => `${JSON.stringify(s.id)}:${JSON.stringify(previews[s.id])}`);
  writeFileSync(new URL('previews.js', root),
    `// Wird von tools/previews.mjs erzeugt: Lied -> [Ausschnitt, Cover]. Nicht von Hand ändern.\nconst PREVIEWS = {\n${lines.join(',\n')}\n};\n`);
};

for (const song of songs.filter((s) => !previews[s.id])) {
  const hit = await music.itunes(song);
  if (hit) {
    previews[song.id] = [hit.preview, hit.cover];
    save();
    if (hit.year !== song.year) {
      console.log(`${hit.year < song.year ? 'FRÜHER' : 'später'}  ${song.year} ${song.id}  iTunes: ${hit.year} ${hit.title} – ${hit.artist} (${hit.album})`);
    }
  } else {
    console.log(`FEHLT   ${song.year} ${song.id}  statt dessen: ${results.slice(0, 3).map((r) => `${r.trackName} – ${r.artistName} (${r.collectionName})`).join(' / ')}`);
  }
  await sleep(PAUSE);
}
save();
console.log(`${Object.keys(previews).length} von ${songs.length} Liedern haben einen Ausschnitt.`);
