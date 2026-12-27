{
const $ = (id) => document.getElementById(id);
const audio = $('audio');

let session = store.get('online', null); // { code, name }, damit Neuladen nicht rauswirft
let data = null;     // letzter Stand des Raums aus der Datenbank
let picked = null;   // { round, slot }: gewählt, aber noch nicht abgeschickt
let buzzed = 0;      // Runde, für die schon vibriert wurde

const isHost = () => data?.host === Net.uid;
const nameOf = (id) => data.players?.[id]?.name || 'Jemand';

function show(id) {
  for (const s of ['gate', 'lobby', 'play']) $(s).hidden = s !== id;
}

/* ---------- Beitreten ---------- */

function gate(message = '') {
  data = null;
  audio.pause();
  $('gate-message').textContent = message;
  show('gate');
}

function busy(on) {
  $('join').disabled = $('create').disabled = on;
}

const PROBLEMS = {
  auth: 'In Firebase ist die anonyme Anmeldung noch nicht eingeschaltet (FIREBASE.md, Schritt 2).',
  rules: 'In Firebase fehlen noch die Datenbankregeln (FIREBASE.md, Schritt 4).',
  database: 'Der Spielserver antwortet nicht. Prüft euer Internet. Falls es noch nie ging, fehlt in Firebase die Realtime Database (FIREBASE.md, Schritt 3).',
};

async function enter(action) {
  busy(true);
  $('gate-message').textContent = '';
  try {
    await Net.connect();
    await action();
  } catch (error) {
    console.error(error);
    gate(PROBLEMS[error.missing] || 'Keine Verbindung zum Spielserver. Prüft euer Internet und versucht es nochmal.');
  }
  busy(false);
}

async function join(code, name) {
  if (!await Net.join(code, name)) {
    store.set('online', null);
    gate(`Ein Spiel mit dem Code ${code} gibt es nicht.`);
    return;
  }
  open(code, name);
}

const NO_NAME = 'Du'; // steht im Spiel gegen Bots, wenn kein Name eingetragen ist

function open(code, name) {
  session = { code, name };
  if (!Net.local) store.set('online', session);
  if (name !== NO_NAME) store.set('name', name);
  $('rename').hidden = true;
  Net.watch(code, update);
  keepAwake();
}

$('code').oninput = () => { $('code').value = $('code').value.replace(/\D/g, ''); };

$('join-form').onsubmit = (e) => {
  e.preventDefault();
  const name = $('name').value.trim();
  const code = $('code').value;
  if (!name) { $('gate-message').textContent = 'Wie heißt du?'; return; }
  if (!/^\d{4}$/.test(code)) { $('gate-message').textContent = 'Der Code hat vier Ziffern.'; return; }
  unlockAudio(audio);
  Net = FirebaseNet;
  enter(() => join(code, name));
};

$('create').onclick = () => {
  const name = $('name').value.trim();
  if (!name) { $('gate-message').textContent = 'Wie heißt du?'; $('name').focus(); return; }
  Net = FirebaseNet;
  enter(async () => open(await Net.create(name, Rules.newGame('line')), name));
};

$('solo').onclick = async () => {
  const name = $('name').value.trim() || NO_NAME;
  Net = LocalNet;
  open(await Net.create(name, Rules.newGame('line')), name);
  addBot();
  addBot();
};

/* ---------- Bots ---------- */

const BOT_NAMES = ['Bot Berta', 'Bot Kalle', 'Bot Uschi', 'Bot Günni', 'Bot Moni'];

function addBot() {
  const taken = Object.values(data.players).map((p) => p.name);
  const name = BOT_NAMES.find((n) => !taken.includes(n));
  if (name) Net.setBot(`bot${BOT_NAMES.indexOf(name)}`, { name, joined: Date.now() + taken.length, online: true, bot: true });
}
$('add-bot').onclick = addBot;

for (const button of document.querySelectorAll('.leave')) {
  button.onclick = async () => {
    // Der Gastgeber führt erst alle zurück in die Lobby, dort schließt er den Raum.
    if (isHost() && data.state.phase !== 'lobby') { host.stop(); return; }
    store.set('online', null);
    const hosting = isHost();
    gate();
    await (hosting ? Net.close() : Net.leave());
  };
}

async function keepAwake() {
  try { await navigator.wakeLock?.request('screen'); } catch { /* nicht unterstützt */ }
}
document.addEventListener('visibilitychange', () => {
  if (data && document.visibilityState === 'visible') keepAwake();
});

/* ---------- Gastgeber: Musik und Spielablauf ---------- */

const host = (() => {
  let deck = null;
  let secret = store.get('secret', null); // { code, round, song }: kennt nur der Gastgeber
  let upcoming = null;
  let loading = 0;   // Runde, für die gerade ein Lied gesucht wird
  let revealed = 0;  // Runde, die schon aufgedeckt wurde
  let retried = false;
  let botRound = 0;  // Runde, für die die Bots schon nachdenken

  const lists = () => store.get('lists', ['int', 'de', 'rap']);
  const getDeck = () => (deck ||= createDeck(lists()));
  const toCard = ({ year, title, artist }) => ({ year, title, artist });
  const mySecret = () => secret?.code === session.code && secret.round === data.state.round;

  function drawCard() {
    const song = getDeck().draw();
    getDeck().markPlayed(song);
    return toCard(song);
  }

  function options(state) {
    const line = Rules.lineOf(state);
    if (Rules.single(state.mode)) return { previous: line[0] };
    return state.mode === 'all' ? { avoidYears: line.map((c) => c.year) } : {};
  }

  function start(mode) {
    deck = null;
    upcoming = null;
    revealed = 0;
    botRound = 0;
    unlockAudio(audio);
    nextRound(Rules.newGame(mode, data.state.round));
  }

  function nextRound(state = data.state) {
    audio.pause();
    const next = Rules.startRound(state, data.players, drawCard);
    loading = next.round; // vor dem Speichern, sonst sucht check() doppelt
    Net.setState(next);
    load(next);
  }

  async function load(state) {
    const { round } = state;
    loading = round;
    retried = false;
    $('info').textContent = 'Lied wird gesucht …';
    try {
      const song = await (upcoming || getDeck().preload(options(state)));
      upcoming = null;
      if (loading !== round || data?.state.round !== round) return;
      getDeck().markPlayed(song);
      secret = { code: session.code, round, song };
      store.set('secret', secret);
      audio.src = song.preview;
      audio.play().catch(() => {});
      await Net.setState({ ...data.state, ready: true });
    } catch {
      upcoming = null;
      if (loading === round) { loading = -round; render(); }
    }
  }

  // Gleicher Spieler, anderes Lied. Neue Rundennummer, damit alte Tipps nicht zählen.
  function otherSong() {
    audio.pause();
    upcoming = null;
    const next = { ...data.state, round: data.state.round + 1, ready: false };
    loading = next.round;
    Net.setState(next);
    load(next);
  }

  // Auch vorzeitig durch den Gastgeber: Wer noch nicht getippt hat, trinkt.
  function reveal() {
    const { state } = data;
    if (!mySecret() || revealed === state.round) return;
    revealed = state.round;
    const next = Rules.resolve(state, data.players, data.answers, toCard(secret.song));
    Net.setState(next);
    if (state.mode !== 'line') upcoming = getDeck().preload(options(next));
  }

  // Der Nächste ist dran, niemand trinkt, das Lied bleibt.
  function skip() {
    if (mySecret()) upcoming = Promise.resolve(secret.song);
    nextRound();
  }

  function stop() {
    audio.pause();
    loading = 0;
    Net.setState({ ...data.state, phase: 'lobby' });
  }

  // Bots hören kurz zu und liegen in etwa zwei von drei Fällen richtig.
  function wakeBots() {
    const { state, players } = data;
    if (botRound === state.round) return;
    botRound = state.round;
    const line = Rules.lineOf(state);
    const slots = [...line, null].map((_, slot) => slot);
    for (const id of Rules.guessers(state, players).filter((p) => players[p]?.bot)) {
      const wantRight = Math.random() < 0.65;
      const options = slots.filter((slot) => Rules.fits(line, slot, secret.song.year) === wantRight);
      const slot = options[Math.floor(Math.random() * options.length)] ?? 0;
      setTimeout(() => {
        const now = data?.state;
        if (now?.phase === 'guess' && now.round === state.round && data.players[id]) Net.answer(state.round, slot, id);
      }, 2500 + Math.random() * 3000);
    }
  }

  // Läuft bei jeder Änderung im Raum.
  function check() {
    const { state, players, answers } = data;
    if (state.phase !== 'guess') return;
    if (state.ready ? !mySecret() : Math.abs(loading) !== state.round) {
      // Seite wurde neu geladen, bevor das Lied feststand.
      load(state);
    } else if (state.ready) {
      if (!audio.src) audio.src = secret.song.preview;
      if (Rules.complete(state, players, answers)) reveal();
      else wakeBots();
    }
  }

  audio.onerror = async () => {
    if (!data || !isHost() || !mySecret()) return;
    const { round } = secret;
    if (!retried) {
      // Adresse abgelaufen? Einmal frisch suchen.
      retried = true;
      const media = await Music.search(secret.song).catch(() => null);
      if (!data || data.state.round !== round) return;
      if (media) {
        Object.assign(secret.song, media);
        audio.src = media.preview;
        audio.play().catch(() => {});
        return;
      }
    }
    getDeck().markBroken(secret.song);
    if (data.state.phase === 'guess') otherSong();
  };

  return { start, nextRound, otherSong, reveal, skip, stop, check, get failed() { return loading < 0; } };
})();

audio.onplaying = () => { if (data) { $('record').classList.add('playing'); render(); } };
audio.onpause = audio.onended = () => { $('record').classList.remove('playing'); if (data) render(); };
$('record').onclick = () => { if (audio.src) audio.paused ? audio.play().catch(() => {}) : audio.pause(); };
$('next').onclick = () => (data.state.winner ? host.stop() : host.nextRound());
$('other-song').onclick = () => host.otherSong();
$('end-round').onclick = () => host.reveal();
$('skip').onclick = () => host.skip();

$('host-form').onsubmit = (e) => {
  e.preventDefault();
  const lists = [...document.getElementsByName('list')].filter((i) => i.checked).map((i) => i.value);
  const error = Rules.online(data.players).length < 2 ? 'Es müssen mindestens zwei mitspielen. Du kannst auch einen Bot dazuholen.'
    : !lists.length ? 'Wähle mindestens eine Musikliste aus.' : '';
  $('host-error').textContent = error;
  if (error) return;
  store.set('lists', lists);
  host.start(new FormData(e.target).get('mode'));
};

$('invite').onclick = async () => {
  const url = `${location.origin}${location.pathname}?code=${session.code}`;
  try {
    if (navigator.share) await navigator.share({ title: 'Früher oder Später', text: `Spiel mit! Code: ${session.code}`, url });
    else {
      await navigator.clipboard.writeText(url);
      $('invite').textContent = 'Link kopiert';
      setTimeout(() => { $('invite').textContent = 'Freunde einladen'; }, 2000);
    }
  } catch { /* Teilen abgebrochen */ }
};

/* ---------- Anzeige ---------- */

function update(room) {
  if (!room?.state) {
    store.set('online', null);
    gate('Das Spiel wurde beendet.');
    return;
  }
  data = room;
  if (isHost()) host.check();
  render();
}

function render() {
  const { state } = data;
  for (const button of document.querySelectorAll('.leave')) {
    button.textContent = !isHost() ? 'Verlassen' : state.phase === 'lobby' ? 'Spiel schließen' : 'Spiel beenden';
  }
  if (state.phase === 'lobby') { renderLobby(); show('lobby'); } else { renderPlay(); show('play'); }
}

function renderLobby() {
  const { state, players } = data;
  $('lobby-title').textContent = Net.local ? 'Allein gegen Bots' : 'Euer Code';
  $('lobby-code').hidden = $('invite').hidden = !!Net.local;
  $('lobby-code').textContent = session.code;
  $('add-bot').hidden = !isHost() || Object.values(players || {}).filter((p) => p.bot).length >= BOT_NAMES.length;
  $('lobby-players').replaceChildren(...Rules.byJoined(players).map((id) => {
    const li = document.createElement('li');
    const stat = state.stats?.[id];
    li.innerHTML = `<b></b> <span></span>${tally(stat?.sips || 0)}`;
    li.classList.toggle('away', !players[id].online);
    li.children[0].textContent = players[id].name + (id === data.host && !Net.local ? ' (Gastgeber)' : '');
    li.children[1].textContent = !players[id].online ? 'gerade nicht da'
      : stat ? `${sips(stat.sips)}, ${stat.right} von ${stat.total} richtig` : '';
    const action = (text, label, onclick) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.setAttribute('aria-label', label);
      button.onclick = onclick;
      li.append(button);
    };
    if (id === Net.uid) action('Name ändern', 'Deinen Namen ändern', startRename);
    if (players[id].bot && isHost()) action('Entfernen', `${players[id].name} entfernen`, () => Net.setBot(id, null));
    return li;
  }));
  $('host-form').hidden = !isHost();
  $('lobby-wait').textContent = isHost() ? '' : `Gleich geht’s los. ${nameOf(data.host)} startet das Spiel.`;
}

function startRename() {
  $('rename').hidden = !$('rename').hidden;
  $('rename-error').textContent = '';
  if ($('rename').hidden) return;
  $('new-name').value = session.name === NO_NAME ? '' : session.name;
  $('new-name').focus();
}

$('rename').onsubmit = async (e) => {
  e.preventDefault();
  const name = $('new-name').value.trim();
  const taken = Object.entries(data.players)
    .some(([id, p]) => id !== Net.uid && p.name.toLowerCase() === name.toLowerCase());
  $('rename-error').textContent = !name ? 'Wie heißt du?' : taken ? `${name} ist schon dabei.` : '';
  if (!name || taken) return;
  // Sofort merken, sonst käme beim Neuladen der alte Name zurück.
  const old = session.name;
  const remember = (value) => {
    session = { ...session, name: value };
    if (!Net.local) store.set('online', session);
    if (value !== NO_NAME) store.set('name', value);
  };
  remember(name);
  $('rename').hidden = true;
  try {
    await Net.rename(name);
  } catch {
    remember(old);
    $('rename').hidden = false;
    $('rename-error').textContent = 'Das hat nicht geklappt. Versuch es nochmal.';
  }
};

function renderPlay() {
  const { state, players, answers } = data;
  const me = Net.uid;
  const guessing = state.phase === 'guess';
  const mine = Rules.guessers(state, players).includes(me);
  const answered = Rules.answerOf(state, answers, me);
  const canPick = guessing && !!state.ready && mine && answered === null;
  if (picked?.round !== state.round) picked = null;

  $('play').dataset.view = Rules.single(state.mode) ? 'two' : 'line';
  $('play').dataset.phase = state.phase;
  $('who').textContent = !guessing ? 'Auflösung'
    : Rules.together(state.mode) ? 'Alle sind dran'
    : mine ? 'Du bist dran' : `${nameOf(state.turn)} ist dran`;
  $('record').hidden = !isHost();
  $('info').innerHTML = info(state, players, answers, guessing, mine, answered);

  renderTurns(state, players, answers);

  const chosen = guessing && mine ? answered ?? picked?.slot : null;
  drawLine(state, canPick, chosen);

  $('verdict').hidden = guessing;
  if (!guessing) $('verdict').textContent = verdict(state);
  $('confirm').hidden = !(canPick && picked);
  $('next').hidden = guessing || !isHost();
  $('next').textContent = state.winner ? 'Zurück zur Lobby' : 'Nächstes Lied';
  $('host-tools').hidden = !guessing || !isHost();
  $('other-song').textContent = host.failed ? 'Nochmal versuchen' : 'Anderes Lied';
  $('end-round').hidden = !state.ready;
  $('skip').hidden = !state.ready || Rules.together(state.mode);

  if (state.phase === 'result' && state.drinks?.[me] && buzzed !== state.round) {
    buzzed = state.round;
    navigator.vibrate?.(300);
  }
}

// Alle Namen in Spielreihenfolge. Hell ist, wer dran ist. Tippen alle gleichzeitig,
// zeigt ein Haken, wer schon fertig ist.
function renderTurns(state, players, answers) {
  const all = Rules.together(state.mode);
  const active = Rules.guessers(state, players);
  const shown = Rules.byJoined(players).filter((id) => players[id].online || active.includes(id));
  $('turns').hidden = state.phase !== 'guess';
  $('turns').setAttribute('aria-label', all ? 'Wer noch tippen muss' : 'Reihenfolge');
  $('turns').replaceChildren(...shown.map((id) => {
    const done = all && Rules.answerOf(state, answers, id) !== null;
    const on = active.includes(id) && !done;
    const li = document.createElement('li');
    li.classList.toggle('on', on);
    if (on && !all) li.setAttribute('aria-current', 'true');
    li.textContent = (id === Net.uid ? 'Du' : nameOf(id)) + (!all ? '' : done ? ' ✓' : ' …');
    return li;
  }));
}

// Liefert HTML, Namen werden deshalb maskiert.
function info(state, players, answers, guessing, mine, answered) {
  const safe = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const pot = state.mode === 'guess' ? `${sips(state.pot)} im Topf${tally(state.pot)}` : '';
  if (!guessing) {
    if (state.mode !== 'line') return pot;
    return `${safe(nameOf(state.turn))} hat ${state.lines[state.turn].length} von ${Rules.GOAL} Liedern`;
  }
  if (isHost() && host.failed && !state.ready) return 'Keine Musik gefunden. Prüfe dein Internet.';
  if (!state.ready) return 'Lied wird gesucht …';
  if (Rules.together(state.mode) && answered !== null) {
    const waiting = Rules.guessers(state, players).filter((id) => Rules.answerOf(state, answers, id) === null);
    return safe(`Warten auf ${names(waiting.map(nameOf))}`);
  }
  if (isHost() && audio.paused) return 'Tippe auf die Platte, um das Lied abzuspielen.';
  if (pot) return pot;
  if (state.mode === 'line') {
    const count = `${Rules.lineOf(state).length} von ${Rules.GOAL} Liedern`;
    return mine ? `Wo gehört das Lied hin? Du hast ${count}.` : safe(`${nameOf(state.turn)} hat ${count}.`);
  }
  if (!mine) return 'Alle tippen gleichzeitig.';
  return `Du musst noch tippen: ${state.mode === 'all' ? 'Wo gehört das Lied hin?' : 'Früher oder später als das Lied davor?'}`;
}

function verdict(state) {
  const losers = Object.keys(state.drinks || {});
  const others = losers.filter((id) => id !== Net.uid).map(nameOf);
  if (state.winner) return state.winner === Net.uid ? 'Du hast gewonnen!' : `${nameOf(state.winner)} hat gewonnen!`;
  let text;
  if (Rules.together(state.mode)) {
    text = !losers.length ? 'Alle richtig, keiner trinkt!'
      : losers.includes(Net.uid) ? (others.length ? `Du trinkst einen Schluck, mit ${names(others)}.` : 'Du trinkst einen Schluck!')
      : `${names(others)} ${others.length === 1 ? 'trinkt' : 'trinken'} einen Schluck.`;
    if (state.restart) text += ' Die Reihe ist voll, eine neue beginnt.';
  } else {
    const me = state.turn === Net.uid;
    const wrong = Rules.answerOf(state, data.answers, state.turn) === null ? 'Nicht getippt!' : 'Falsch!';
    const amount = sips(state.drinks?.[state.turn] || 0);
    text = !losers.length ? (me ? 'Richtig!' : `${nameOf(state.turn)} liegt richtig!`)
      : me ? `${wrong} Du trinkst ${amount}.` : `${wrong} ${nameOf(state.turn)} trinkt ${amount}.`;
  }
  return text;
}

let drawn = '';
function drawLine(state, canPick, chosen) {
  const cards = state.phase === 'result' ? state.show : Rules.lineOf(state);
  // Nur bei echten Änderungen neu aufbauen, sonst springt die Reihe beim Scrollen.
  const key = JSON.stringify([state.round, state.phase, cards, canPick, chosen]);
  if (key === drawn) return;
  const sameRound = drawn.startsWith(`[${state.round},"${state.phase}"`);
  drawn = key;

  const gap = (slot) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gap';
    button.textContent = chosen === slot && !Rules.single(state.mode) ? 'Hierhin'
      : slot === 0 ? 'Früher' : slot === cards.length ? 'Später' : 'Dazwischen';
    button.disabled = !canPick;
    button.setAttribute('aria-pressed', chosen === slot);
    button.onclick = () => pick(slot);
    return button;
  };
  const items = [];
  if (state.phase === 'guess') items.push(gap(0));
  cards.forEach((card, i) => {
    const div = document.createElement('div');
    div.className = card.fresh ? 'card fresh' : 'card';
    div.innerHTML = '<b></b><span></span>';
    div.children[0].textContent = card.year;
    div.children[1].textContent = `${card.title} – ${card.artist}`;
    items.push(div);
    if (state.phase === 'guess') items.push(gap(i + 1));
  });
  const { scrollTop } = $('line');
  $('line').replaceChildren(...items);
  const fresh = $('line').querySelector('.fresh');
  if (fresh) requestAnimationFrame(() => fresh.scrollIntoView({ block: 'center' }));
  else $('line').scrollTop = sameRound ? scrollTop : 0;
}

function pick(slot) {
  const { round, mode } = data.state;
  if (Rules.single(mode)) { Net.answer(round, slot); return; }
  picked = { round, slot };
  render();
}

$('confirm').onclick = () => { if (picked) Net.answer(picked.round, picked.slot); };

/* ---------- Los ---------- */

const invited = new URLSearchParams(location.search).get('code');
const known = session?.name || store.get('name', '');
$('name').value = known === NO_NAME ? '' : known;
if (/^\d{4}$/.test(invited || '')) $('code').value = invited;

if (!FIREBASE_CONFIG) {
  busy(true);
  $('gate-message').textContent = 'Spiele mit Code gehen erst, wenn Firebase eingerichtet ist. Allein gegen Bots kannst du schon spielen.';
} else if (session && (!invited || invited === session.code)) {
  enter(() => join(session.code, session.name));
}
}
