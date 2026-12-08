import type { PosterResponse } from '../../../shared/schemas'
import type { PosterState } from '../state/types'

/**
 * Safety net only: the server reports "failed" itself after 5.5 min (STALE_AFTER_MS), so the page
 * must wait longer than that. Giving up earlier hid posters that were still being painted.
 */
export const POSTER_MAX_WAIT_MS = 6.5 * 60_000
export const POSTER_POLL_MS = 3000

export function posterFromResponse(r: PosterResponse): Partial<PosterState> {
  return {
    status: r.status,
    profession: r.profession,
    reason: r.reason,
    imageUrl: r.imageUrl,
    attemptsLeft: r.attemptsLeft,
  }
}
