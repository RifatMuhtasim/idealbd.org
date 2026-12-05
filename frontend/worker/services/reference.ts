/** Next reference number for this year (Asia/Dhaka), e.g. IKS-2026-00123. Atomic in D1. */
export async function nextReference(db: D1Database): Promise<string> {
  const year = new Date(Date.now() + 6 * 3600_000).getUTCFullYear()
  const row = await db
    .prepare(
      `INSERT INTO counters (name, value) VALUES (?1, 1)
       ON CONFLICT(name) DO UPDATE SET value = value + 1
       RETURNING value`,
    )
    .bind(`reference-${year}`)
    .first<{ value: number }>()
  return `IKS-${year}-${String(row?.value ?? 1).padStart(5, '0')}`
}
