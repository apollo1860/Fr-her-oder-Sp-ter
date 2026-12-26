{
const $ = (id) => document.getElementById(id);
const audio = $('audio');
const game = $('game');

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(`fos-${key}`)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`fos-${key}`, JSON.stringify(value)); } catch { /* privater Modus */ }
  },
};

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

/* ---------- Start ---------- */

let setup = store.get('setup', { players: [], mode: 'turns', lists: ['int', 'de'] });
let state = null;

function show(id) {
  for (const s of ['setup', 'game', 'end']) $(s).hidden = s !== id;
  scrollTo(0, 0);
}

function renderSetup() {
  $('players').replaceChildren(...setup.players.map((name, i) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.setAttribute('aria-label', `${name} entfernen`);
    button.onclick = () => { setup.players.splice(i, 1); store.set('setup', setup); renderSetup(); };
    li.append(button);
    return li;
  }));
  for (const input of document.getElementsByName('mode')) input.checked = input.value === setup.mode;
  for (const input of document.getElementsByName('list')) {
    input.checked = setup.lists.includes(input.value);
    $(`count-${input.value}`).textContent = `${SONGS.filter((s) => s.list === input.value).length} Lieder`;
  }
  $('resume').hidden = !store.get('game', null);
}

function addPlayer() {
  const name = $('player-name').value.trim();
  if (!name) return true;
  if (setup.players.some((p) => p.toLowerCase() === name.toLowerCase())) {
    $('setup-error').textContent = `${name} ist schon dabei.`;
    return false;
  }
  setup.players.push(name);
  $('player-name').value = '';
  $('setup-error').textContent = '';
  store.set('setup', setup);
  renderSetup();
  return true;
}

$('add-player').onclick = () => { addPlayer(); $('player-name').focus(); };
$('player-name').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); addPlayer(); } };
$('setup-form').onchange = (e) => {
  if (e.target.name === 'mode') setup.mode = e.target.value;
  if (e.target.name === 'list') {
    setup.lists = [...document.getElementsByName('list')].filter((i) => i.checked).map((i) => i.value);
  }
  store.set('setup', setup);
};

$('setup-form').onsubmit = (e) => {
  e.preventDefault();
  if (!addPlayer()) return;
  const error = !setup.players.length ? 'Tragt zuerst ein, wer mitspielt.'
    : !setup.lists.length ? 'Wählt mindestens eine Musikliste aus.' : '';
  $('setup-error').textContent = error;
  if (error) return;
  begin({
    mode: setup.mode, lists: [...setup.lists], turn: 0, pot: 1, previous: null,
    players: setup.players.map((name) => ({ name, sips: 0, right: 0, total: 0 })),
  });
};

$('resume').onclick = () => begin(store.get('game', null));

/* ---------- Liedauswahl ---------- */

// Gespielte Lieder bleiben gemerkt, damit auch der nächste Abend neue bringt.
let played = new Set(store.get('played', []));
let broken = new Set();

function draw(previous) {
  const pool = SONGS.filter((s) => state.lists.includes(s.list) && !broken.has(s.id)
    && s.year !== previous?.year);
  if (!pool.length) return null;
  let fresh = pool.filter((s) => !played.has(s.id));
  if (!fresh.length) {
    played = new Set(previous ? [previous.id] : []);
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

// Sucht ein Lied, zu dem es wirklich einen Ausschnitt gibt.
async function prepare(previous) {
  for (let i = 0; i < 12; i++) {
    const song = draw(previous);
    if (!song) break;
    const media = await Music.find(song);
    if (media) return { ...song, ...media };
    broken.add(song.id);
  }
  throw new Error('nothing found');
}

/* ---------- Spielablauf ---------- */

let current = null;
let upcoming = null; // Promise des nächsten Lieds, wird während der Runde geladen
let votes = {};
let round = 0;       // verwirft Antworten, die zu einer alten Runde gehören
let retried = false;

function begin(saved) {
  state = saved;
  current = null;
  upcoming = null;
  // Safari erlaubt spätere Wiedergabe nur, wenn das Audio-Element schon beim Tippen startet.
  audio.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  audio.play().catch(() => {});
  show('game');
  nextSong();
}

function preload(previous) {
  const promise = prepare(previous);
  promise.catch(() => {}); // Fehler wird erst beim Benutzen angezeigt
  return promise;
}

async function nextSong() {
  const id = ++round;
  audio.pause();
  const loading = upcoming || preload(state.previous);
  upcoming = null;
  current = null;
  votes = {};
  retried = false;
  render('guess');
  $('status').textContent = 'Lied wird gesucht …';
  try {
    const song = await loading;
    if (id !== round) return;
    current = song;
  } catch {
    if (id !== round) return;
    $('status').textContent = 'Keine Musik gefunden. Prüft eure Internetverbindung.';
    $('skip').textContent = 'Nochmal versuchen';
    return;
  }
  played.add(current.id);
  store.set('played', [...played]);
  $('status').textContent = '';
  audio.src = current.preview;
  play();
  if (state.previous) render('guess');
  else reveal(null); // Das erste Lied ist nur der Startpunkt
}

function play() {
  audio.play().catch((e) => {
    if (e.name === 'NotAllowedError') $('status').textContent = 'Tippt auf die Platte, um das Lied zu starten.';
  });
}

audio.onplaying = () => { if (current) { $('record').classList.add('playing'); $('status').textContent = ''; } };
audio.onpause = audio.onended = () => $('record').classList.remove('playing');
audio.onerror = async () => {
  if (!current) return;
  const id = round;
  if (!retried) {
    // Gespeicherte Adresse veraltet? Einmal frisch suchen.
    retried = true;
    const media = await Music.search(current).catch(() => null);
    if (id !== round) return;
    if (media) {
      Object.assign(current, media);
      audio.src = media.preview;
      play();
      return;
    }
  }
  broken.add(current.id);
  if (game.dataset.phase === 'guess') nextSong();
  else $('status').textContent = 'Das Lied lässt sich nicht abspielen.';
};

$('record').onclick = () => { if (current) audio.paused ? play() : audio.pause(); };
$('skip').onclick = nextSong;
$('earlier').onclick = () => guess('earlier');
$('later').onclick = () => guess('later');

function guess(side) {
  if (!current || game.dataset.phase !== 'guess' || state.mode !== 'turns') return;
  const answer = current.year < state.previous.year ? 'earlier' : 'later';
  const player = state.players[state.turn];
  player.total++;
  let verdict;
  if (side === answer) {
    player.right++;
    state.pot++;
    verdict = `Richtig, ${player.name}!`;
  } else {
    player.sips += state.pot;
    verdict = `Falsch! ${player.name} trinkt ${sips(state.pot)}.`;
    state.pot = 1;
    navigator.vibrate?.(300);
  }
  state.turn = (state.turn + 1) % state.players.length;
  reveal(answer, verdict);
}

function vote(index, side) {
  if (!current) return;
  votes[index] = side;
  renderVotes();
  if (Object.keys(votes).length < state.players.length) return;
  const answer = current.year < state.previous.year ? 'earlier' : 'later';
  const losers = [];
  state.players.forEach((player, i) => {
    player.total++;
    if (votes[i] === answer) player.right++;
    else { player.sips++; losers.push(player.name); }
  });
  if (losers.length) navigator.vibrate?.(300);
  reveal(answer, !losers.length ? 'Alle richtig, keiner trinkt!'
    : `${names(losers)} ${losers.length === 1 ? 'trinkt' : 'trinken'} einen Schluck.`);
}

function reveal(answer, verdict = 'Merkt euch das Jahr. Beim nächsten Lied wird geraten.') {
  $('year').textContent = current.year;
  $('song').textContent = `${current.title} – ${current.artist}`;
  $('verdict').textContent = verdict;
  if (current.cover) $('cover').src = current.cover;
  render('result', answer);
  const { id, year, title, artist, cover } = current;
  state.previous = { id, year, title, artist, cover };
  store.set('game', state);
  upcoming = preload(state.previous);
}

$('next').onclick = nextSong;

/* ---------- Anzeige ---------- */

function render(phase, answer) {
  game.dataset.phase = phase;
  game.dataset.mode = state.mode;
  game.toggleAttribute('data-first', !state.previous);
  if (answer) game.dataset.answer = answer; else delete game.dataset.answer;

  const guessing = phase === 'guess';
  const byTurn = state.mode === 'turns';
  $('earlier').disabled = $('later').disabled = !(guessing && byTurn && current);
  $('skip').textContent = 'Anderes Lied';

  if (!guessing) {
    $('turn').textContent = state.previous ? 'Auflösung' : 'Das Startlied';
  } else {
    $('cover').removeAttribute('src');
    $('turn').textContent = !state.previous ? 'Das Startlied'
      : byTurn ? `${state.players[state.turn].name} ist dran` : 'Was tippt ihr?';
    if (state.previous) {
      $('prev-year').textContent = state.previous.year;
      $('prev-song').textContent = `${state.previous.title} – ${state.previous.artist}`;
      $('prev-cover').hidden = !state.previous.cover;
      if (state.previous.cover) $('prev-cover').src = state.previous.cover;
    }
    if (!byTurn) renderVotes();
  }
  $('pot').innerHTML = byTurn ? `${tally(state.pot)}<span>${sips(state.pot)} im Topf</span>` : '';
}

function renderVotes() {
  if ($('votes').children.length !== state.players.length || !Object.keys(votes).length) {
    $('votes').replaceChildren(...state.players.map((player, i) => {
      const row = document.createElement('div');
      row.className = 'vote';
      const name = document.createElement('b');
      name.textContent = player.name;
      const [early, late] = [['earlier', 'Früher'], ['later', 'Später']].map(([side, text]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.side = side;
        button.textContent = text;
        button.setAttribute('aria-label', `${player.name}: ${text}`);
        button.onclick = () => vote(i, side);
        return button;
      });
      row.append(early, name, late);
      return row;
    }));
  }
  [...$('votes').children].forEach((row, i) => {
    for (const button of row.querySelectorAll('button')) {
      button.disabled = !current || !state.previous;
      button.setAttribute('aria-pressed', votes[i] === button.dataset.side);
    }
  });
}

$('quit').onclick = () => {
  round++;
  current = upcoming = null;
  audio.pause();
  $('scores').replaceChildren(...[...state.players].sort((a, b) => b.sips - a.sips).map((p) => {
    const li = document.createElement('li');
    li.innerHTML = `<b></b><span>${sips(p.sips)}, ${p.right} von ${p.total} richtig</span>${tally(p.sips)}`;
    li.firstChild.textContent = p.name;
    return li;
  }));
  show('end');
};
$('continue').onclick = () => begin(state);
$('again').onclick = () => { renderSetup(); show('setup'); };

renderSetup();
}
