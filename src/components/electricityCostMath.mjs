const parseDecimal = value => {
  const normalized = String(value).trim().replace(',', '.');
  return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : NaN;
};

export function estimateAnnual(device, variableRate) {
  const watts = parseDecimal(device.watts);
  const count = parseDecimal(device.count);
  const hours = parseDecimal(device.hours);
  const days = parseDecimal(device.days);
  const rate = parseDecimal(variableRate);
  if (![watts, count, hours, days, rate].every(Number.isFinite) ||
      !Number.isSafeInteger(count) || count < 1 ||
      hours < 0 || hours > 24 ||
      !Number.isInteger(days) || days < 0 || days > 365 ||
      watts < 0 || rate < 0) return null;
  const kwh = watts * count * hours * days / 1000;
  const cost = kwh * rate;
  return Number.isFinite(kwh) && Number.isFinite(cost) ? {kwh, cost} : null;
}

export function deltaAnnual(a, b) {
  if (!a || !b) return null;
  return {
    kwh: Math.abs(b.kwh - a.kwh),
    cost: Math.abs(b.cost - a.cost),
    more: Math.abs(b.cost - a.cost) < 0.005 ? -1 : Number(b.cost > a.cost),
  };
}
