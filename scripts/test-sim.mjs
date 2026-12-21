import assert from 'node:assert/strict';
import { lamp, motor } from '../src/components/sim/core.mjs';
for (let mode = 0; mode <= 4; mode++) {
  const n = [1, 1, 2, 3, 1][mode];
  for (let state = 0; state < 2 ** n; state++) {
    const bits = [1, 2, 4].map((mask) => Boolean(mask & state));
    const level = lamp(mode, bits, 42);
    if (mode === 4) assert.equal(level, bits[0] ? 42 : 0);
    else if (mode < 2) assert.equal(level, bits[0] ? 100 : 0);
    else
      assert.equal(
        level,
        bits.slice(0, n).filter(Boolean).length % 2 ? 0 : 100,
      );
    for (let i = 0; i < n; i++) {
      const changed = bits.map((b, j) => (i === j ? !b : b));
      assert.notEqual(Boolean(lamp(mode, changed, 42)), Boolean(level));
    }
  }
}
for (const poles of [2, 4, 6]) {
  const star = motor(false, poles, 50, 4),
    delta = motor(true, poles, 50, 4);
  assert.equal(Math.round(star.volts), 231);
  assert.equal(delta.volts, 400);
  assert.equal(star.field, 6000 / poles);
  assert.equal(star.rotor, 5760 / poles);
}
console.log('Five switch types and motor examples OK');
import { readFileSync } from 'node:fs';
import { prepare, find } from '../src/components/find.mjs';
for (const [lang, query] of [
  ['', 'Comment fonctionne le va-et-vient ?'],
  ['/nl', 'wisselschakeling'],
  ['/en', 'two-way switch'],
]) {
  const pages = prepare(
    JSON.parse(readFileSync('build' + lang + '/guides.json')),
  );
  for (const [q, destination] of [
    [query, 'interrupteurs?vue=navettes'],
    ['dimmer', 'interrupteurs?vue=dimmer'],
    ['TN-C-S', 'regimes-de-terre?vue=tncs'],
  ]) {
    assert.equal(find(pages, q)[0].url, lang + '/' + destination);
  }
}
