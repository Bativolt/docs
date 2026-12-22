import { strict as assert } from 'node:assert';
import {
  equations,
  fields,
  solve,
  readValue,
  expression,
} from '../src/components/solar/formulas.mjs';
const data = {
  U: 230,
  I: 10,
  R: 23,
  PF: 0.8,
  S: 2300,
  P: 2000,
  t: 0.5,
  E: 1,
  T: 0.33,
};
for (const id of Object.keys(equations)) {
  const [y] = equations[id],
    v = { ...data };
  v[y] = solve(id, y, v).result;
  for (const x of fields(id)) {
    const a = solve(id, x, { ...v, [x]: undefined });
    assert.ok(Math.abs(a.result - v[x]) < 1e-8, id + ' ' + x);
    assert.ok(expression(a, (k) => k).length > 0);
  }
}
assert.equal(readValue('P', '2,3', 'kW'), 2300);
assert.equal(readValue('t', '30', 'min'), 0.5);
assert.equal(readValue('I', '30', 'mA'), 0.03);
assert.equal(readValue('R', '2', 'kΩ'), 2000);
assert.ok(isNaN(readValue('R', '', 'Ω')));
assert.equal(solve('ohm', 'I', { R: 0, U: 230 }).error, 'zero');
assert.equal(
  solve('tri', 'P', { U: 400, I: 16, PF: 1 }).result,
  Math.sqrt(3) * 400 * 16,
);
assert.equal(solve('ac', 'PF', { P: 1600, S: 1500 }).error, 'range');
assert.equal(solve('resist', 'U', { R: 12, P: 48 }).result, 24);
assert.equal(solve('joule', 'I', { R: 12, P: 48 }).result, 2);
assert.equal(solve('energie', 'E', { P: 2000, t: 0.5 }).result, 1);
assert.equal(solve('cout', 'C', { T: 0.25, E: 4 }).result, 1);
console.log(
  'Formula targets',
  Object.keys(equations)
    .map((k) => fields(k).length)
    .reduce((a, b) => a + b),
  'OK',
);
