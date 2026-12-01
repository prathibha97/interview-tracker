/** Small integer counts should never acquire fractional or inflated chart ticks. */
export function countAxis(values: number[]) {
  const maximum = Math.max(1, ...values);
  const step = Math.max(1, Math.ceil(maximum / 4));
  const ceiling = Math.ceil(maximum / step) * step;
  return { maximum: ceiling, ticks: Array.from({ length: ceiling / step + 1 }, (_, index) => index * step) };
}
