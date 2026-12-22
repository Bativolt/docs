// SI base for power, voltage, current and resistance. Time in hours, energy in kWh.
export const units = {
  U: { V: 1, mV: 0.001, kV: 1000 },
  I: { A: 1, mA: 0.001 },
  R: { Ω: 1, kΩ: 1000, MΩ: 1e6 },
  P: { W: 1, kW: 1000 },
  S: { VA: 1, kVA: 1000 },
  PF: { '×': 1 },
  t: { h: 1, min: 1 / 60, s: 1 / 3600 },
  E: { kWh: 1, Wh: 0.001 },
  C: { '€': 1 },
  T: { '€/kWh': 1, 'ct/kWh': 0.01 },
};
export const labels = {
  U: 'Tension|Spanning|Voltage',
  I: 'Courant|Stroom|Current',
  R: 'Résistance|Weerstand|Resistance',
  P: 'Puissance active|Actief vermogen|Active power',
  S: 'Puissance apparente|Schijnbaar vermogen|Apparent power',
  PF: 'Facteur de puissance|Arbeidsfactor|Power factor',
  t: 'Durée de marche|Bedrijfsduur|Run time',
  E: 'Énergie|Energie|Energy',
  C: 'Coût variable|Variabele kosten|Variable cost',
  T: 'Prix de l’énergie|Energieprijs|Energy price',
};
// In each identity y = factor × numerator / denominator. A repeated symbol denotes a square.
export const equations = {
  dc: ['P', 'UI'],
  mono: ['P', ['U', 'I', 'PF']],
  tri: ['P', ['U', 'I', 'PF'], '', Math.sqrt(3)],
  ohm: ['U', 'RI'],
  joule: ['P', 'IIR'],
  resist: ['P', 'UU', 'R'],
  apparent: ['S', 'UI'],
  apparent3: ['S', 'UI', '', Math.sqrt(3)],
  ac: ['P', ['S', 'PF']],
  energie: ['E', 'Pt', '', 0.001],
  cout: ['C', 'ET'],
};
export function fields(id) {
  const [y, a, b = ''] = equations[id];
  return [...new Set([y, ...a, ...b])];
}
export function readValue(key, value, unit) {
  const raw = String(value).trim().replace(',', '.');
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) return NaN;
  const n = Number(raw) * units[key][unit];
  return Number.isFinite(n) && n >= 0 && (key !== 'PF' || n <= 1) ? n : NaN;
}
export function solve(id, target, values) {
  const [y, a, b = '', k = 1] = equations[id];
  if (!fields(id).includes(target)) return { error: 'invalid' };
  const vars = fields(id).filter((x) => x !== target);
  if (
    vars.some(
      (x) =>
        !Number.isFinite(values[x]) ||
        values[x] < 0 ||
        (x === 'PF' && values[x] > 1),
    )
  )
    return { error: 'invalid' };
  const rest = (arr) => [...arr].filter((x) => x !== target);
  const left = target === y || b.includes(target);
  const top = left ? rest(a) : [y, ...b];
  const bottom = left ? (target === y ? [...b] : [y]) : rest(a);
  if (bottom.some((x) => !values[x]) || rest(b).some((x) => !values[x]))
    return { error: 'zero' };
  const factor = left ? k : 1 / k;
  const prod = (arr) => arr.reduce((p, x) => p * values[x], 1);
  const square = [...a].filter((x) => x === target).length === 2;
  const ratio = (prod(top) * factor) / prod(bottom);
  const result = square ? Math.sqrt(ratio) : ratio;
  if (
    !Number.isFinite(result) ||
    (target === 'PF' && result > 1 + 1e-12) ||
    (b.includes(target) && result === 0)
  )
    return { error: 'range' };
  return {
    result: target === 'PF' ? Math.min(1, result) : result,
    top,
    bottom,
    square,
    k,
    left,
  };
}
export function expression(solution, display) {
  const { top, bottom, square, k, left } = solution;
  const num = top.map(display),
    den = bottom.map(display);
  if (k === Math.sqrt(3)) (left ? num : den).unshift('√3');
  if (k === 0.001) (left ? den : num).push('1 000');
  const divider = den.join(' × ');
  const body =
    num.join(' × ') +
    (den.length
      ? ' ÷ ' + (den.length > 1 ? '(' + divider + ')' : divider)
      : '');
  return square ? '√(' + body + ')' : body;
}
