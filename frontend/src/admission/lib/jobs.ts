// The two Step 4 jobs: the AI roadmap and the future poster. Both start right after the test.
import type { Dispatch } from 'react'
import type { Lang } from '../../../shared/i18n'
import { buildTemplateRoadmap, type TemplateInput } from '../../../shared/roadmapTemplate'
import { api, ApiError } from '../api'
import type { AdmissionAction } from '../state/types'
import { posterFromResponse } from './poster'

/** Asks the server for the roadmap; on any failure builds the class template locally, so one always shows. */
export async function fetchRoadmap(
  dispatch: Dispatch<AdmissionAction>,
  applicationId: string,
  lang: Lang,
  fallback: TemplateInput,
): Promise<void> {
  dispatch({ type: 'roadmap/loading' })
  try {
    const r = await api.getRoadmap(applicationId, lang)
    dispatch({ type: 'roadmap/ready', data: r.roadmap, source: r.source, lang: r.lang })
  } catch {
    dispatch({ type: 'roadmap/ready', data: buildTemplateRoadmap(fallback), source: 'template', lang })
  }
}

/** Starts (or retries) poster generation. Polling then follows the status until it is ready. */
export async function startPoster(dispatch: Dispatch<AdmissionAction>, applicationId: string): Promise<void> {
  dispatch({ type: 'poster/set', poster: { status: 'starting', startedAt: Date.now() } })
  try {
    const r = await api.startPoster(applicationId)
    dispatch({ type: 'poster/set', poster: { ...posterFromResponse(r), startedAt: Date.now() } })
  } catch (err) {
    const exhausted = err instanceof ApiError && err.kind === 'attempts_exceeded'
    const noPhoto = err instanceof ApiError && err.kind === 'no_photo'
    dispatch({
      type: 'poster/set',
      poster: { status: noPhoto ? 'none' : 'failed', ...(exhausted ? { attemptsLeft: 0 } : {}) },
    })
  }
}
