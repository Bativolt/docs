export const historicalScenarios = ['south', 'east', 'west', 'eastWest'];

export function historicalPower(input) {
  if (typeof input !== 'string' || !/^\d{1,3}(?:[.,]\d{1,2})?$/.test(input.trim())) return null;
  const value = Number(input.trim().replace(',', '.'));
  return value > 0 && value <= 100 ? value : null;
}

export function historicalSeries(rows, scenario, kwp) {
  const index = historicalScenarios.indexOf(scenario);
  if (index === -1) throw new RangeError('Unknown PVGIS scenario');
  const annual = rows.map(([year, south, east, west]) => {
    const specific = [south, east, west, (east + west) / 2][index];
    return { year, specific, energy: kwp == null ? null : specific * kwp };
  });
  const ordered = [...annual].sort((a, b) => a.specific - b.specific);
  const middle = Math.floor(ordered.length / 2);
  const median = ordered.length % 2 ? ordered[middle].specific
    : (ordered[middle - 1].specific + ordered[middle].specific) / 2;
  return { annual, min: ordered[0], max: ordered.at(-1), median };
}
