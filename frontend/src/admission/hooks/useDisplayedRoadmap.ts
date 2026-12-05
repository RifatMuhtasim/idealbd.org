import { useMemo } from 'react'
import { buildTemplateRoadmap, firstNameOf } from '../../../shared/roadmapTemplate'
import type { Roadmap } from '../../../shared/schemas'
import { useLang } from '../../lang-context'
import { useAdmission } from '../state/admission-context'

/**
 * The roadmap to show. A template roadmap follows the language toggle;
 * an AI roadmap stays in the language it was written in.
 */
export function useDisplayedRoadmap(): Roadmap | null {
  const { state } = useAdmission()
  const { lang } = useLang()
  const { roadmap, student, results } = state

  return useMemo(() => {
    if (roadmap.status !== 'ready' || !roadmap.data) return null
    if (roadmap.source === 'template' && roadmap.lang !== lang && student && results) {
      return buildTemplateRoadmap({
        classId: student.classId,
        firstName: firstNameOf(student.name),
        results: results.skills,
        lang,
      })
    }
    return roadmap.data
  }, [roadmap, student, results, lang])
}
