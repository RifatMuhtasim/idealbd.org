import { useEffect, useState } from 'react'
import type { Lang } from '../../../shared/i18n'
import { formatNumber } from '../../format'
import type { TestMode } from '../config/classes'
import StarBurst from './StarBurst'
import { optionsFor, visualFor, type Option, type Question } from './types'

type Props = {
  question: Question
  order: string[] | undefined
  lang: Lang
  mode: TestMode
  reaction: { optionId: string; cheer: string } | null
  reducedMotion: boolean
  lookCarefully: string
  onChoose: (optionId: string) => void
  /** Called when the question (not the memorize phase) is on screen, to start its timer. */
  onReady: () => void
}

type Layout = 'emoji' | 'short' | 'long'

function optionLabel(o: Option, lang: Lang): string {
  if (o.text) return o.text[lang]
  if (o.num !== undefined) return formatNumber(o.num, lang)
  return ''
}

function layoutFor(options: Option[], lang: Lang): Layout {
  if (options.every((o) => o.emoji && !o.text && o.num === undefined)) return 'emoji'
  if (options.every((o) => !o.emoji && optionLabel(o, lang).length <= 6)) return 'short'
  return 'long'
}

function visualSize(text: string): string {
  const len = [...text.replace(/\s/g, '')].length
  if (len <= 3) return 'text-7xl'
  if (len <= 7) return 'text-5xl'
  if (len <= 12) return 'text-4xl'
  return 'text-3xl'
}

export default function QuestionCard(props: Props) {
  const { question, order, lang, mode, reaction, reducedMotion, lookCarefully, onChoose, onReady } = props
  const memorizeMs = 2500 + 500 * (question.memorize?.length ?? 0)
  const [phase, setPhase] = useState<'memorize' | 'ask'>(question.memorize ? 'memorize' : 'ask')

  useEffect(() => {
    if (phase === 'ask') {
      onReady()
      return
    }
    const id = setTimeout(() => setPhase('ask'), memorizeMs)
    return () => clearTimeout(id)
  }, [phase, memorizeMs, onReady])

  if (phase === 'memorize' && question.memorize) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 py-6 text-center">
        <p className="font-display text-3xl font-extrabold text-brand">👀 {lookCarefully}</p>
        <div className="flex flex-wrap justify-center gap-3 rounded-[2rem] bg-white p-6 shadow-lg">
          {question.memorize.map((m, i) => (
            <span key={i} className="grid h-20 w-20 place-items-center rounded-2xl bg-sun/20 font-display text-5xl font-bold">
              {formatNumber(m, lang)}
            </span>
          ))}
        </div>
        <div className="h-2 w-48 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <div
            className="h-full origin-left bg-brand"
            style={{
              animation: reducedMotion ? undefined : `iks-shrink ${memorizeMs}ms linear forwards`,
            }}
          />
        </div>
      </div>
    )
  }

  const options = optionsFor(question, lang)
  const ordered = (order ?? options.map((o) => o.id))
    .map((id) => options.find((o) => o.id === id))
    .filter((o): o is Option => o !== undefined)
  const layout = layoutFor(ordered, lang)
  const visual = visualFor(question, lang)
  const cols =
    layout === 'long' ? 'grid-cols-1' : ordered.length === 2 ? 'grid-cols-2' : ordered.length === 4 ? 'grid-cols-2' : 'grid-cols-3'

  return (
    <div className="mx-auto flex min-h-full w-full max-w-xl flex-col justify-center gap-5 py-4">
      {question.passage && (
        <p className="rounded-3xl bg-white p-5 text-lg leading-relaxed shadow-sm ring-1 ring-ink/5">
          {question.passage[lang]}
        </p>
      )}

      <h2
        className={`text-center font-display font-extrabold leading-snug ${mode === 'picture' ? 'text-2xl' : 'text-2xl sm:text-3xl'}`}
      >
        {question.prompt[lang]}
      </h2>

      {visual && (
        <div
          className={`mx-auto rounded-[2rem] bg-white px-6 py-4 text-center font-display font-bold tracking-wide break-words shadow-sm ring-1 ring-ink/5 ${visualSize(visual)}`}
        >
          {formatNumber(visual, lang)}
        </div>
      )}

      <div className="relative">
        {reaction && (
          <p
            aria-live="polite"
            className="pointer-events-none absolute -top-12 right-0 left-0 z-10 text-center font-display text-4xl font-extrabold text-coral motion-safe:animate-pop"
          >
            {reaction.cheer}
          </p>
        )}
        <div className={`grid gap-3 ${cols}`}>
          {ordered.map((o) => {
            const chosen = reaction?.optionId === o.id
            const label = optionLabel(o, lang)
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => onChoose(o.id)}
                disabled={reaction !== null}
                aria-label={label || o.emoji}
                className={`relative flex min-h-16 items-center justify-center gap-3 rounded-3xl border-4 bg-white px-4 py-3 font-display font-bold shadow-md transition active:scale-95 disabled:cursor-default ${
                  chosen ? 'border-sun bg-sun/20 motion-safe:animate-pop' : 'border-transparent'
                } ${reaction && !chosen ? 'opacity-70' : ''} ${
                  layout === 'emoji' ? 'min-h-28 text-6xl' : layout === 'short' ? 'min-h-20 text-3xl' : 'text-xl'
                }`}
              >
                {o.emoji && <span className={layout === 'long' ? 'text-3xl' : ''}>{o.emoji}</span>}
                {label && <span>{label}</span>}
                {chosen && !reducedMotion && <StarBurst />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
