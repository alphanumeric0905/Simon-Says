export function calculateAverage(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
