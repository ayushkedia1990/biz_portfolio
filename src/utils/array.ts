export function ensureMinLength<T>(items: readonly T[], minimum: number): T[] {
  if (items.length === 0 || items.length >= minimum) {
    return [...items]
  }
  return Array.from({ length: minimum }, (_, index) => items[index % items.length]!)
}
