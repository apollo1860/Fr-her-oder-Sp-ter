// node --test tools/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const Rules = new Function(`${readFileSync(new URL('../rules.js', import.meta.url), 'utf8')};return Rules`)();
const card = (year) => ({ year, title: `T${year}`, artist: 'A' });
const line = (...years) => years.map(card);
const years = (cards) => cards.map((c) => c.year);
const players = { a: { joined: 1, online: true }, b: { joined: 2, online: true }, c: { joined: 3, online: true } };
const say = (state, slots) => Object.fromEntries(Object.entries(slots).map(([id, slot]) => [id, { round: state.round, slot }]));

test('fits: Lücke muss stimmen, gleiches Jahr passt auf beide Seiten', () => {
  const l = line(1970, 1980, 1990);
  assert.deepEqual([0, 1, 2, 3].map((s) => Rules.fits(l, s, 1985)), [false, false, true, false]);
  assert.deepEqual([0, 1, 2, 3].map((s) => Rules.fits(l, s, 1980)), [false, true, true, false]);
  assert.deepEqual([0, 1, 2, 3].map((s) => Rules.fits(l, s, 1960)), [true, false, false, false]);
});

test('nextTurn: reihum, überspringt Abwesende', () => {
  assert.equal(Rules.nextTurn(players, undefined), 'a');
  assert.equal(Rules.nextTurn(players, 'c'), 'a');
  assert.equal(Rules.nextTurn({ ...players, b: { joined: 2, online: false } }, 'a'), 'c');
  assert.equal(Rules.nextTurn({ a: players.a }, 'a'), 'a');
});

test('guess: Topf wächst, wer falsch liegt, trinkt ihn', () => {
  let s = Rules.startRound(Rules.newGame('guess'), players, () => card(1980));
  assert.equal(s.turn, 'a');
  s = Rules.resolve(s, players, say(s, { a: 1 }), card(1990));
  assert.deepEqual([s.pot, s.drinks, years(s.lines.shared)], [2, {}, [1990]]);
  s = Rules.startRound(s, players, () => assert.fail());
  assert.equal(s.turn, 'b');
  s = Rules.resolve(s, players, say(s, { b: 1 }), card(1985));
  assert.deepEqual([s.pot, s.drinks, s.stats.b], [1, { b: 2 }, { sips: 2, right: 0, total: 1 }]);
  assert.deepEqual(years(s.show), [1985, 1990]);
});

test('line: eigene Reihen, nur Richtiges bleibt, 10 Lieder gewinnen', () => {
  let s = Rules.startRound(Rules.newGame('line'), players, () => card(1980));
  s = Rules.resolve(s, players, say(s, { a: 1 }), card(1990));
  assert.deepEqual(years(s.lines.a), [1980, 1990]);
  s = Rules.startRound(s, players, () => card(2000));
  s = Rules.resolve(s, players, say(s, { b: 1 }), card(1950));
  assert.deepEqual([years(s.lines.b), s.drinks, years(s.show)], [[2000], { b: 1 }, [1950, 2000]]);
  s = { ...s, turn: 'c', lines: { ...s.lines, a: line(1, 2, 3, 4, 5, 6, 7, 8, 9) } };
  s = Rules.startRound(s, players, () => assert.fail());
  assert.equal(Rules.resolve(s, players, say(s, { a: 9 }), card(10)).winner, 'a');
});

test('all: alle tippen gleichzeitig, wer nicht tippt, trinkt', () => {
  let s = Rules.startRound(Rules.newGame('all'), players, () => card(1980));
  const old = { c: { round: s.round - 1, slot: 1 } };
  assert.equal(Rules.complete(s, players, { ...say(s, { a: 1, b: 0 }), ...old }), false);
  assert.equal(Rules.complete(s, players, say(s, { a: 1, b: 0, c: 1 })), true);
  assert.equal(Rules.complete(s, { ...players, c: { joined: 3, online: false } }, say(s, { a: 1, b: 0 })), true);
  s = Rules.resolve(s, players, { ...say(s, { a: 1, b: 0 }), ...old }, card(1990));
  assert.deepEqual([s.drinks, years(s.lines.shared), s.restart], [{ b: 1, c: 1 }, [1980, 1990], false]);
  s = Rules.startRound({ ...s, lines: { shared: line(1, 2, 3, 4, 5, 6, 7, 8, 9) } }, players);
  s = Rules.resolve(s, players, {}, card(10));
  assert.deepEqual([s.restart, years(s.lines.shared), s.show.length], [true, [10], 10]);
});

test('guessall: alle vergleichen mit dem Lied davor, jeder Fehler ein Schluck', () => {
  let s = Rules.startRound(Rules.newGame('guessall'), players, () => card(1980));
  assert.equal(Rules.complete(s, players, say(s, { a: 1, b: 0 })), false);
  s = Rules.resolve(s, players, say(s, { a: 1, b: 0 }), card(1990));
  assert.deepEqual([s.drinks, years(s.lines.shared), s.turn, s.pot], [{ b: 1, c: 1 }, [1990], undefined, 1]);
  s = Rules.startRound(s, players, () => assert.fail());
  s = Rules.resolve(s, players, say(s, { a: 0, b: 0, c: 0 }), card(1985));
  assert.deepEqual([s.drinks, years(s.lines.shared)], [{}, [1985]]);
});
