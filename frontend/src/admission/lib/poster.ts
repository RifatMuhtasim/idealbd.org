import type { PosterResponse } from '../../../shared/schemas'
import type { PosterState } from '../state/types'

/** How long the client waits for a poster before offering "Try again". */
export const POSTER_MAX_WAIT_MS = 150_000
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
