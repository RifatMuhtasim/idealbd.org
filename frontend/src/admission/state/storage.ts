import { initialState } from './reducer'
import { STEPS, type AdmissionState } from './types'

const KEY = 'iks-admission-v1'

/** Repairs a restored state so the flow never resumes on a step it can't render. */
function normalize(s: AdmissionState): AdmissionState {
  const base = initialState()
  const state: AdmissionState = { ...base, ...s, roadmap: { ...base.roadmap, ...s.roadmap } }
  if (!state.student || !state.applicationId) return { ...state, step: 'student' }
  if (state.step === 'test' && !state.test) return { ...state, step: 'handoff' }
  if ((state.step === 'result' || state.step === 'form') && !state.results) return { ...state, step: 'handoff', test: null }
  if (state.step === 'success' && !state.referenceNo) return { ...state, step: 'form' }
  if (state.roadmap.status === 'loading') state.roadmap = { ...state.roadmap, status: 'idle' }
  return state
}

export function loadState(): AdmissionState {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return initialState()
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'version' in parsed &&
      parsed.version === 1 &&
      'step' in parsed &&
      STEPS.includes(parsed.step as AdmissionState['step'])
    ) {
      return normalize(parsed as AdmissionState)
    }
  } catch {
    // Storage blocked (private mode) or corrupt JSON: start fresh.
  }
  return initialState()
}

export function saveState(state: AdmissionState): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Quota exceeded or storage blocked: the flow still works, it just won't survive a refresh.
  }
}

export function clearState(): void {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
