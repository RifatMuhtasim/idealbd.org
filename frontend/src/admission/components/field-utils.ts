/** Shared input styling: 48px+ tall, rounded, clear focus and error states. */
export function inputClass(hasError: boolean): string {
  return `block w-full min-h-12 rounded-xl border bg-white px-4 py-3 text-base outline-none transition placeholder:text-ink/45 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20 ${
    hasError ? 'border-danger' : 'border-brand-300'
  }`
}

export function describedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  if (hasError) return `${id}-error`
  if (hasHint) return `${id}-hint`
  return undefined
}
