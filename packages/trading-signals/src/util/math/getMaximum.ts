// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function getMaximum(values: number[]) {
  let max = Number.MIN_SAFE_INTEGER;
  for (const value of values) {
    if (max < value) {
      max = value;
    }
  }
  return max;
}
