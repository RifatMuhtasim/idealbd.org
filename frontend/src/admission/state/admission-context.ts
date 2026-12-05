import { createContext, useContext, type Dispatch } from 'react'
import type { AdmissionAction, AdmissionState } from './types'

export type AdmissionContextValue = {
  state: AdmissionState
  dispatch: Dispatch<AdmissionAction>
}

export const AdmissionContext = createContext<AdmissionContextValue | null>(null)

export function useAdmission(): AdmissionContextValue {
  const ctx = useContext(AdmissionContext)
  if (!ctx) throw new Error('useAdmission must be used inside <AdmissionProvider>')
  return ctx
}
