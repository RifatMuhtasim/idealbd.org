import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { AdmissionContext } from './admission-context'
import { admissionReducer } from './reducer'
import { loadState, saveState } from './storage'

export function AdmissionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(admissionReducer, undefined, loadState)

  // Persist every change so a refresh resumes at the same step.
  useEffect(() => saveState(state), [state])

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <AdmissionContext.Provider value={value}>{children}</AdmissionContext.Provider>
}
