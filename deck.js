// Gemeinsame Bausteine beider Spielversionen: Speicher und Liedauswahl.
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(`fos-${key}`)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`fos-${key}`, JSON.stringify(value)); } catch { /* privater Modus */ }
  },
};

// Rap war früher Teil der anderen beiden Listen: gespeicherte Auswahlen einmalig ergänzen.
if (!store.get('rap-list', false)) {
  const add = (lists) => [...new Set([...lists, 'rap'])];
  for (const key of ['setup', 'game']) {
    const saved = store.get(key, null);
    if (saved?.lists) store.set(key, { ...saved, lists: add(saved.lists) });
  }
  const lists = store.get('lists', null);
  if (lists) store.set('lists', add(lists));
  store.set('rap-list', true);
}

function createDeck(lists) {
  // Gespielte Lieder bleiben gemerkt, damit auch der nächste Abend neue bringt.
  let played = new Set(store.get('played', []));
  const broken = new Set();

  // previous: Lied, mit dem verglichen wird. avoidYears: Jahre, die schon ausliegen.
  function draw({ previous = null, avoidYears = [] } = {}) {
    const years = new Set(avoidYears);
    if (previous) years.add(previous.year);
    const pool = SONGS.filter((s) => lists.includes(s.list) && !broken.has(s.id) && !years.has(s.year));
    if (!pool.length) return null;
    let fresh = pool.filter((s) => !played.has(s.id));
    if (!fresh.length) {
      played = new Set();
      fresh = pool;
    }
    if (previous) {
      // Münzwurf statt reinem Zufall: Sonst wäre nach einem alten Lied fast immer
      // „später“ richtig und man müsste die Musik gar nicht kennen.
      const earlier = Math.random() < 0.5;
      const side = fresh.filter((s) => (s.year < previous.year) === earlier);
      if (side.length) fresh = side;
      const near = fresh.filter((s) => Math.abs(s.year - previous.year) <= 20);
      if (near.length) fresh = near;
    }
    return fresh[Math.floor(Math.random() * fresh.length)];
  }

  const markPlayed = (song) => { played.add(song.id); store.set('played', [...played]); };
  const markBroken = (song) => broken.add(song.id);

  // Sucht ein Lied, zu dem es wirklich einen Ausschnitt gibt.
  async function prepare(options) {
    for (let i = 0; i < 12; i++) {
      const song = draw(options);
      if (!song) break;
      const media = await Music.find(song);
      if (media) return { ...song, ...media };
      markBroken(song);
    }
    throw new Error('nothing found');
  }

  // Wie prepare, aber im Voraus: Fehler fallen erst beim Benutzen auf.
  function preload(options) {
    const promise = prepare(options);
    promise.catch(() => {});
    return promise;
  }

  return { draw, preload, markPlayed, markBroken };
}

const sips = (n) => (n === 1 ? '1 Schluck' : `${n} Schlucke`);
const names = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} und ${list.at(-1)}`);

// Strichliste wie auf dem Bierdeckel: vier Striche, der fünfte quer.
function tally(n) {
  let lines = '';
  for (let i = 0; i < n; i++) {
    const x = Math.floor(i / 5) * 48 + 6;
    lines += i % 5 === 4
      ? `<path d="M${x - 5} 25L${x + 32} 5"/>`
      : `<path d="M${x + (i % 5) * 9} 3l-1 24"/>`;
  }
  const width = Math.floor(n / 5) * 48 + (n % 5) * 9 + 1;
  return n ? `<svg viewBox="0 0 ${width} 30" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true">${lines}</svg>` : '';
}

// Muss direkt beim Tippen laufen: Safari erlaubt spätere Wiedergabe sonst nicht.
function unlockAudio(audio) {
  audio.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  audio.play().catch(() => {});
}
