import { summarizeSkills, type Skill, type SkillResults } from '../../../shared/skills'
import { useLang } from '../../lang-context'
import { SKILL_EMOJI } from '../config/skills'

function Chips({ skills, tone }: { skills: Skill[]; tone: 'strong' | 'grow' }) {
  const { t } = useLang()
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((s) => (
        <li
          key={s}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-bold ${
            tone === 'strong' ? 'bg-sun/30' : 'bg-sky/20'
          }`}
        >
          <span aria-hidden>{SKILL_EMOJI[s]}</span>
          {t.admissionFlow.skills[s]}
        </li>
      ))}
    </ul>
  )
}

/** Warm summary: strengths and "areas we'll grow together". Never a score or pass/fail. */
export default function StrengthsSummary({ results }: { results: SkillResults }) {
  const { t } = useLang()
  const r = t.admissionFlow.result
  const { strong, grow } = summarizeSkills(results)

  if (!strong.length && !grow.length) {
    return <p className="rounded-3xl bg-white p-5 font-semibold shadow-sm ring-1 ring-ink/5">🌱 {r.gettingStarted}</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <h2 className="mb-3 font-display text-xl font-bold">🌟 {r.strengthsTitle}</h2>
        {strong.length ? <Chips skills={strong} tone="strong" /> : <p className="text-ink/70">{r.gettingStarted}</p>}
      </section>
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <h2 className="mb-3 font-display text-xl font-bold">🌱 {r.growTitle}</h2>
        {grow.length ? <Chips skills={grow} tone="grow" /> : <p className="text-ink/70">{r.allRound}</p>}
      </section>
    </div>
  )
}
