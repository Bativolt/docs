import assert from 'node:assert/strict';
import { hobCaps, hobModes, hobEstimate, hobTool } from '../src/components/hob.mjs';
assert.equal(hobTool[0], 'taque');
assert.deepEqual(Object.keys(hobModes), ['1N', '2N', '3N']);
assert.deepEqual(hobEstimate('1N', ['7200']), { total: 7200, phases: [7200 / 230], highest: 7200 / 230 });
assert.deepEqual(hobEstimate('2N', ['4200', '3000']), { total: 7200, phases: [4200 / 230, 3000 / 230], highest: 4200 / 230 });
assert.deepEqual(hobEstimate('3N', ['2000', '3600', '1600']), { total: 7200, phases: [2000 / 230, 3600 / 230, 1600 / 230], highest: 3600 / 230 });
assert.equal(hobEstimate('1N', ['3600,50']).total, 3600.5);
for (const [mode, loads] of [['noN', ['7200']], ['unknown', ['7200']], ['2N', ['7200']], ['2N', ['7200', '']], ['1N', ['0']], ['1N', ['1e4']], ['1N', ['-1']], ['1N', ['25001']], ['3N', ['10000','10000','10000']]]) {
  assert.equal(hobEstimate(mode, loads), null, mode + ' ' + loads);
}
assert.deepEqual(hobCaps['2.5'], [16, 20]);
assert.deepEqual(hobCaps['4'], [20, 25]);
assert.deepEqual(hobCaps['6'], [32, 40]);
assert(hobEstimate('1N', ['7200']).highest > hobCaps['4'][1]);
assert(!('neutral' in hobEstimate('2N', ['4200', '3000'])));
console.log('Hob estimate: 1N, unbalanced 2N and 3N, strict inputs, blocked unknown/no-neutral, caps.');
