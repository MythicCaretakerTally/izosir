// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function getMinimum(values: number[]) {
  let min = Number.MAX_SAFE_INTEGER;
  for (const value of values) {
    if (min > value) {
      min = value;
    }
  }
  return min;
}
