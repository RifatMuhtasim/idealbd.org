import { uuid } from '../lib/uuid'
import type { AdmissionAction, AdmissionState } from './types'

export const MAX_POSTER_ATTEMPTS = 3

export function initialState(): AdmissionState {
  return {
    version: 1,
    step: 'student',
    applicationId: null,
    student: null,
    photoUrl: null,
    test: null,
    results: null,
    jobsStarted: false,
    roadmap: { status: 'idle', data: null, source: null, lang: null },
    poster: {
      status: 'none',
      profession: null,
      reason: null,
      imageUrl: null,
      attemptsLeft: MAX_POSTER_ATTEMPTS,
      startedAt: null,
    },
    form: {},
    documents: {},
    idempotencyKey: uuid(),
    referenceNo: null,
  }
}

export function admissionReducer(state: AdmissionState, action: AdmissionAction): AdmissionState {
  switch (action.type) {
    case 'student/saved':
      return {
        ...state,
        step: 'handoff',
        student: action.student,
        applicationId: action.applicationId,
        photoUrl: action.photoUrl,
      }
    case 'step/set':
      return { ...state, step: action.step }
    case 'test/start':
      return {
        ...state,
        step: 'test',
        test: {
          questionIds: action.questionIds,
          optionOrder: action.optionOrder,
          index: 0,
          answers: [],
          skipped: 0,
          startedAt: action.startedAt,
        },
        results: null,
      }
    case 'test/answer': {
      if (!state.test) return state
      const test = state.test
      return {
        ...state,
        test: {
          ...test,
          index: test.index + 1,
          answers: action.answer ? [...test.answers, action.answer] : test.answers,
          skipped: action.answer ? test.skipped : test.skipped + 1,
        },
      }
    }
    case 'test/finish':
      return { ...state, step: 'result', results: action.results, jobsStarted: false }
    case 'jobs/started':
      return { ...state, jobsStarted: true }
    case 'roadmap/loading':
      return { ...state, roadmap: { ...state.roadmap, status: 'loading' } }
    case 'roadmap/ready':
      return { ...state, roadmap: { status: 'ready', data: action.data, source: action.source, lang: action.lang } }
    case 'poster/set':
      return { ...state, poster: { ...state.poster, ...action.poster } }
    case 'form/field':
      return { ...state, form: { ...state.form, [action.field]: action.value } }
    case 'document/set': {
      const documents = { ...state.documents }
      if (action.name) documents[action.kind] = action.name
      else delete documents[action.kind]
      return { ...state, documents }
    }
    case 'application/submitted':
      return { ...state, step: 'success', referenceNo: action.referenceNo }
    case 'reset':
      return initialState()
  }
}
