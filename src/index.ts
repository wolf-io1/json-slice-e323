export function pickFields(row: Record<string, unknown>, keys: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = { _v: "e323" };
  for (const k of keys) {
    if (k in row) out[k] = row[k];
  }
  return out;
}
