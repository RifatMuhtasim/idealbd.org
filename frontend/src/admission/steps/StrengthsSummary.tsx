import { Sprout, Star } from 'lucide-react'
import { summarizeSkills, type Skill, type SkillResults } from '../../../shared/skills'
import { useLang } from '../../lang-context'
import { SKILL_ICON } from '../config/skills'

function Chips({ skills, tone }: { skills: Skill[]; tone: 'strong' | 'grow' }) {
  const { t } = useLang()
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((s) => {
        const Icon = SKILL_ICON[s]
        return (
          <li
            key={s}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-ink ${
              tone === 'strong' ? 'bg-accent-50 ring-1 ring-accent/40' : 'bg-brand-50 ring-1 ring-brand-200'
            }`}
          >
            <Icon aria-hidden className={`h-4 w-4 ${tone === 'strong' ? 'text-accent-800' : 'text-brand-700'}`} />
            {t.admissionFlow.skills[s]}
          </li>
        )
      })}
    </ul>
  )
}

const card = 'rounded-2xl bg-white p-5 ring-1 ring-brand-100'

/** Warm summary: strengths and "areas we'll grow together". Never a score or pass/fail. */
export default function StrengthsSummary({ results }: { results: SkillResults }) {
  const { t } = useLang()
  const r = t.admissionFlow.result
  const { strong, grow } = summarizeSkills(results)

  if (!strong.length && !grow.length) {
    return (
      <p className={`flex items-start gap-3 font-semibold ${card}`}>
        <Sprout aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-leaf-700" />
        {r.gettingStarted}
      </p>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Star aria-hidden className="h-5 w-5 text-accent-800" />
          {r.strengthsTitle}
        </h2>
        {strong.length ? <Chips skills={strong} tone="strong" /> : <p className="text-ink/70">{r.gettingStarted}</p>}
      </section>
      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Sprout aria-hidden className="h-5 w-5 text-leaf-700" />
          {r.growTitle}
        </h2>
        {grow.length ? <Chips skills={grow} tone="grow" /> : <p className="text-ink/70">{r.allRound}</p>}
      </section>
    </div>
  )
}
