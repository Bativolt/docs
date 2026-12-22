// Dates of application, not publication. Version 02 corrected the initial text.
export const timeline = [
  ['2020-06-01', '01 + 02', '2019/14633 + 2020/30795 + 2020/30794'],
  ['2022-11-01', '03', '2022/15445'],
  ['2023-06-01', '04', '2023/41114 + 2023/30811'],
  ['2025-03-01', '05', '2024/009613'],
  ['2026-04-01', '06', '2025/007676'],
  ['2026-11-01', '07', '2026/006432'],
];
export function version(date) {
  return timeline.filter(([start]) => start <= date).at(-1)?.[1];
}
export function compare([base, heat, scop, pv, direct, via, price, feed]) {
  if (
    ![base, heat, scop, pv, direct, via, price, feed].every(
      (x) => Number.isFinite(x) && x >= 0,
    ) ||
    !scop ||
    direct + via > 100
  )
    return null;
  const load = base + heat / scop,
    self = (pv * direct) / 100,
    stored = (pv * via) / 100;
  if (self + stored * 0.9 > load) return null;
  return [
    [base + heat, 0],
    [load, 0],
    [load - self, pv - self],
    [load - self - stored * 0.9, pv - self - stored],
  ].map(([grid, sold]) => ({ grid, sold, cost: grid * price - sold * feed }));
}
