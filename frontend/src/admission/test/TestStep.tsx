import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent, type WheelEvent } from 'react'
import { createPortal } from 'react-dom'
import type { ClassId } from '../../../shared/classes'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import { getClassConfig } from '../config/classes'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { fill } from '../lib/text'
import { useAdmission } from '../state/admission-context'
import type { TestAnswer, TestSession } from '../state/types'
import QuestionCard from './QuestionCard'
import { QUESTIONS_BY_ID } from './questionBank'
import { scoreSession, TEST_DURATION_MS } from './scoring'
import { createTestSession } from './selectQuestions'
import SunTimer from './SunTimer'
import type { Question } from './types'

/** Step 3: the silent 2-minute activity. Lazy-loaded; prefetched during Step 1. */
export default function TestStep() {
  const { state, dispatch } = useAdmission()
  const started = useRef(false)
  const classId = state.student?.classId

  useEffect(() => {
    if (state.test || !classId || started.current) return
    started.current = true
    dispatch({ type: 'test/start', ...createTestSession(classId), startedAt: Date.now() })
  }, [state.test, classId, dispatch])

  if (!state.test || !classId) return null
  return <TestRunner test={state.test} classId={classId} />
}

/** Keeps the child inside the activity: no page scroll, pull-to-refresh, or back-swipe. */
function useActivityLock() {
  useEffect(() => {
    const html = document.documentElement
    html.classList.add('test-active')
    const isGuard = () => (history.state as { iksTest?: boolean } | null)?.iksTest === true
    const guard = () => {
      // After a reload the current entry is already a guard: don't stack another one.
      if (!isGuard()) history.pushState({ ...(history.state ?? {}), iksTest: true }, '')
    }
    guard()
    window.addEventListener('popstate', guard)
    return () => {
      html.classList.remove('test-active')
      window.removeEventListener('popstate', guard)
      if (isGuard()) {
        // history.back() is a history traversal, and the browser would restore the hand-off
        // screen's scroll position over the next step. Keep scroll manual until it lands.
        const previous = history.scrollRestoration
        history.scrollRestoration = 'manual'
        window.addEventListener(
          'popstate',
          () => {
            window.scrollTo({ top: 0 })
            history.scrollRestoration = previous
          },
          { once: true },
        )
        history.back()
      }
    }
  }, [])
}

function TestRunner({ test, classId }: { test: TestSession; classId: ClassId }) {
  const { dispatch } = useAdmission()
  const { t, lang } = useLang()
  const tt = t.admissionFlow.test
  const reducedMotion = useReducedMotion()
  const mode = getClassConfig(classId).testMode
  useActivityLock()

  const questions = useMemo(
    () => test.questionIds.map((id) => QUESTIONS_BY_ID.get(id)).filter((q): q is Question => q !== undefined),
    [test.questionIds],
  )
  const total = questions.length
  const current: Question | undefined = questions[test.index]

  const [now, setNow] = useState(() => Date.now())
  const [reaction, setReaction] = useState<{ optionId: string; cheer: string } | null>(null)
  const shownAt = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const timers = useRef<number[]>([])
  const touch = useRef<{ x: number; y: number; atBottom: boolean } | null>(null)
  const lastWheel = useRef(0)

  const elapsed = now - test.startedAt
  const timeUp = elapsed >= TEST_DURATION_MS
  const allDone = test.index >= total
  // Let a tapped answer finish its little celebration before ending on time.
  const isOver = allDone || (timeUp && reaction === null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    const pending = timers.current
    return () => pending.forEach((id) => clearTimeout(id))
  }, [])

  useEffect(() => {
    if (isOver) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [isOver])

  // End smoothly: show "All done!" briefly, then score whatever was answered.
  // (No answers are accepted once it is over, so `test` is stable here.)
  useEffect(() => {
    if (!isOver) return
    const reason = allDone ? 'completed' : 'timeout'
    const id = window.setTimeout(
      () => dispatch({ type: 'test/finish', results: scoreSession(test, reason) }),
      reducedMotion ? 900 : 1800,
    )
    return () => clearTimeout(id)
  }, [isOver, allDone, reducedMotion, dispatch, test])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [test.index])

  const markReady = useCallback(() => {
    shownAt.current = performance.now()
  }, [])

  const choose = (optionId: string) => {
    if (reaction || !current || isOver) return
    const answer: TestAnswer = {
      questionId: current.id,
      skill: current.skill,
      correct: optionId === current.answer,
      ms: Math.round(performance.now() - shownAt.current),
    }
    // Every answer gets the same cheer, so the child never sees "wrong".
    setReaction({ optionId, cheer: tt.cheers[Math.floor(Math.random() * tt.cheers.length)] })
    timers.current.push(
      window.setTimeout(
        () => {
          dispatch({ type: 'test/answer', answer })
          setReaction(null)
        },
        reducedMotion ? 350 : 800,
      ),
    )
  }

  const skip = () => {
    if (reaction || !current || isOver) return
    dispatch({ type: 'test/answer', answer: null })
  }

  const atBottom = () => {
    const el = scrollRef.current
    return !el || el.scrollTop + el.clientHeight >= el.scrollHeight - 4
  }

  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0]
    touch.current = { x: p.clientX, y: p.clientY, atBottom: atBottom() }
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current
    touch.current = null
    if (!start || !start.atBottom) return
    const p = e.changedTouches[0]
    const dx = p.clientX - start.x
    const dy = p.clientY - start.y
    if (dy < -70 && Math.abs(dy) > Math.abs(dx) * 1.5) skip()
  }

  const onWheel = (e: WheelEvent) => {
    if (e.deltaY < 40 || !atBottom()) return
    const t0 = performance.now()
    if (t0 - lastWheel.current < 900) return
    lastWheel.current = t0
    skip()
  }

  // Portal to <body>: a transformed ancestor (step transitions) would otherwise trap position: fixed.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-title"
      className="fixed inset-0 z-[60] flex flex-col bg-gradient-to-b from-sky/20 via-surface to-surface select-none"
      style={{ touchAction: 'pan-y', WebkitTapHighlightColor: 'transparent' }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onWheel={onWheel}
    >
      <div className="px-4 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <div className="mx-auto max-w-xl">
          <h1 id="activity-title" ref={headingRef} tabIndex={-1} className="sr-only">
            {tt.label}
          </h1>
          <SunTimer progress={elapsed / TEST_DURATION_MS} label={tt.timeLabel} />
          <ol className="mt-1 flex justify-center gap-1.5" aria-hidden>
            {questions.map((q, i) => (
              <li
                key={q.id}
                className={`h-2 rounded-full transition-all ${i < test.index ? 'w-2 bg-brand' : i === test.index ? 'w-5 bg-coral' : 'w-2 bg-ink/15'}`}
              />
            ))}
          </ol>
          <p className="sr-only" aria-live="polite">
            {!isOver && fill(tt.progress, { current: test.index + 1, total })}
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain px-4">
        {isOver ? (
          <div className="flex min-h-full flex-col items-center justify-center gap-4 text-center motion-safe:animate-fade-up">
            <span className="text-8xl motion-safe:animate-float" aria-hidden>
              {allDone ? '🎉' : '⏰'}
            </span>
            <p className="font-display text-4xl font-extrabold" role="status">
              {allDone ? tt.doneTitle : tt.timeUpTitle}
            </p>
            <p className="text-xl font-semibold text-ink/70">{tt.doneText}</p>
          </div>
        ) : (
          current && (
            <QuestionCard
              key={current.id}
              question={current}
              order={test.optionOrder[current.id]}
              lang={lang}
              mode={mode}
              reaction={reaction}
              reducedMotion={reducedMotion}
              lookCarefully={tt.lookCarefully}
              onChoose={choose}
              onReady={markReady}
            />
          )
        )}
      </div>

      <div className="px-4 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center">
        {!isOver && (
          <button
            type="button"
            onClick={skip}
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-bold text-ink/50 hover:text-brand-800"
          >
            <span aria-hidden className="motion-safe:animate-float">
              ⌃
            </span>
            {tt.skipHint}
            <span className="sr-only">
              {' '}
              ({formatNumber(test.index + 1, lang)} / {formatNumber(total, lang)})
            </span>
          </button>
        )}
      </div>
    </div>,
    document.body,
  )
}
