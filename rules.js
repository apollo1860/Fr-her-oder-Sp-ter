// Spielregeln der Online-Version, ohne Netz und ohne Anzeige.
// Alle Spielarten sind dasselbe Prinzip: ein Lied an die richtige Stelle einer
// nach Jahren sortierten Reihe legen. „Früher oder später“ ist eine Reihe mit einem Lied.
//   line      jeder hat eine eigene Reihe, einer nach dem anderen ist dran
//   guess     eine gemeinsame Reihe aus dem Lied davor, einer nach dem anderen ist dran
//   guessall  wie guess, aber alle tippen gleichzeitig (ohne Topf)
//   all       eine gemeinsame Reihe, alle legen gleichzeitig dasselbe Lied
const Rules = (() => {
  const GOAL = 10; // so viele Lieder braucht eine Reihe

  // Platz 0 liegt vor dem ersten Lied. Gleiche Jahre passen davor und dahinter.
  const fits = (line, slot, year) =>
    (slot === 0 || line[slot - 1].year <= year) && (slot === line.length || year <= line[slot].year);

  const insert = (line, card) => {
    const at = line.findIndex((c) => c.year > card.year);
    return at < 0 ? [...line, card] : [...line.slice(0, at), card, ...line.slice(at)];
  };

  const together = (mode) => mode === 'all' || mode === 'guessall'; // alle tippen zugleich
  const single = (mode) => mode === 'guess' || mode === 'guessall';  // nur früher oder später

  const lineKey = (state) => (state.mode === 'line' ? state.turn : 'shared');
  const lineOf = (state) => state.lines?.[lineKey(state)] || [];

  const byJoined = (players) => Object.keys(players || {})
    .sort((a, b) => players[a].joined - players[b].joined || (a < b ? -1 : 1));
  const online = (players) => byJoined(players).filter((id) => players[id].online);

  // Nächster in der Reihenfolge des Beitritts, wer gerade weg ist, wird übersprungen.
  function nextTurn(players, turn) {
    const order = byJoined(players);
    const at = order.indexOf(turn);
    return [...order.slice(at + 1), ...order.slice(0, at + 1)].find((id) => players[id].online) || null;
  }

  // Wer in dieser Runde tippen muss.
  const guessers = (state, players) => (together(state.mode) ? online(players) : [state.turn]);

  const answerOf = (state, answers, id) => (answers?.[id]?.round === state.round ? answers[id].slot : null);

  const complete = (state, players, answers) =>
    guessers(state, players).every((id) => answerOf(state, answers, id) !== null);

  // round zählt über Spiele hinweg weiter, sonst gälten Tipps aus dem vorigen Spiel erneut.
  const newGame = (mode, round = Math.floor(Date.now() / 1000)) => ({ mode, phase: 'lobby', round, pot: 1, lines: {}, stats: {} });

  // drawCard() liefert ein Lied, das offen ausgelegt wird.
  function startRound(state, players, drawCard) {
    const next = { ...state, phase: 'guess', ready: false, round: state.round + 1, lines: { ...state.lines } };
    for (const key of ['show', 'card', 'drinks', 'winner', 'restart']) delete next[key];
    if (!together(state.mode)) next.turn = nextTurn(players, state.turn);
    const key = lineKey(next);
    if (!next.lines[key]?.length) next.lines[key] = [drawCard()];
    return next;
  }

  // Deckt auf. Wer nicht getippt hat, trinkt mit.
  function resolve(state, players, answers, card) {
    const line = lineOf(state);
    const next = { ...state, phase: 'result', card, drinks: {}, stats: { ...state.stats }, lines: { ...state.lines } };
    let allRight = true;
    for (const id of guessers(state, players)) {
      const slot = answerOf(state, answers, id);
      const right = slot !== null && slot <= line.length && fits(line, slot, card.year);
      const old = state.stats?.[id] || { sips: 0, right: 0, total: 0 };
      const drink = right ? 0 : (state.mode === 'guess' ? state.pot : 1);
      next.stats[id] = { sips: old.sips + drink, right: old.right + (right ? 1 : 0), total: old.total + 1 };
      if (!right) { next.drinks[id] = drink; allRight = false; }
    }
    next.show = insert(line, { ...card, fresh: true });
    if (single(state.mode)) {
      if (state.mode === 'guess') next.pot = allRight ? state.pot + 1 : 1;
      next.lines.shared = [card];
    } else if (state.mode === 'all') {
      const longer = insert(line, card);
      next.restart = longer.length >= GOAL;
      next.lines.shared = next.restart ? [card] : longer;
    } else if (allRight) {
      next.lines[state.turn] = insert(line, card);
      if (next.lines[state.turn].length >= GOAL) next.winner = state.turn;
    }
    return next;
  }

  return { GOAL, together, single, fits, insert, lineOf, online, byJoined, nextTurn, guessers, answerOf, complete, newGame, startRound, resolve };
})();
