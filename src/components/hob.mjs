export const hobTool = ['taque', 'Taque de cuisson|Kookplaat|Electric hob'];
export const hobCaps = { '1.5': [10, 16], '2.5': [16, 20], '4': [20, 25], '6': [32, 40], '10': [50, 63] };
export const hobModes = { '1N': 1, '2N': 2, '3N': 3 };
export function hobEstimate(mode, raw) {
  const count = hobModes[mode];
  if (!count || !Array.isArray(raw) || raw.length !== count) return null;
  const watts = raw.map((value) => {
    if (typeof value !== 'string' || !/^\d{1,5}(?:[.,]\d{1,2})?$/.test(value.trim())) return NaN;
    return Number(value.trim().replace(',', '.'));
  });
  if (!watts.every((w) => w >= 0 && w <= 25000)) return null;
  const total = watts.reduce((a, b) => a + b, 0);
  if (total <= 0 || total > 25000) return null;
  const phases = watts.map((w) => w / 230);
  return { total, phases, highest: Math.max(...phases) };
}
