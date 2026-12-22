const rad = Math.PI / 180;
// Brussels. Solar hours, azimuth relative to south, west positive.
export function sun(hour, dec) {
  const h = (hour - 12) * 15 * rad,
    p = 50.85 * rad,
    d = dec * rad;
  return {
    height:
      Math.asin(
        Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h),
      ) / rad,
    az:
      Math.atan2(
        Math.sin(h),
        Math.cos(h) * Math.sin(p) - Math.tan(d) * Math.cos(p),
      ) / rad,
  };
}
export function obstruction(profile, az) {
  const f = (az + 180) / 30,
    i = Math.floor(f);
  return (1 - f + i) * profile[i % 12] + (f - i) * profile[(i + 1) % 12];
}
export const cold = (v, n, b, temp) => v * n * (1 + (b / 100) * (temp - 25));
export const watts = (v, i, pf, phases) =>
  v * i * pf * (phases === 3 ? Math.sqrt(3) : 1);
