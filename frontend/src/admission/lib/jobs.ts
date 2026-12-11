// Step 4 job: the AI learning roadmap, started right after the test.
import type { Dispatch } from 'react'
import type { Lang } from '../../../shared/i18n'
import { buildTemplateRoadmap, type TemplateInput } from '../../../shared/roadmapTemplate'
import { api } from '../api'
import type { AdmissionAction } from '../state/types'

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
