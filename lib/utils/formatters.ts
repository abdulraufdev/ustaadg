export function normalize(value: string) {
  return value.trim().toLowerCase()
}

export function normalizeList(values: string[]) {
  return [...new Set(values.map(normalize).filter(Boolean))]
}
