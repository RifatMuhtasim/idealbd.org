/** Shared input styling: 48px+ tall, rounded, clear focus and error states. */
export function inputClass(hasError: boolean): string {
  return `block w-full min-h-12 rounded-2xl border-2 bg-white px-4 py-3 text-base outline-none transition placeholder:text-ink/35 focus:border-grape focus:ring-4 focus:ring-grape/15 ${
    hasError ? 'border-coral' : 'border-ink/10'
  }`
}

export function describedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  if (hasError) return `${id}-error`
  if (hasHint) return `${id}-hint`
  return undefined
}
