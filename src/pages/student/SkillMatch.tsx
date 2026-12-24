import { CheckCircle2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'

const questions = [
  { title: 'I enjoy solving problems with clear steps.', area: 'Analytical thinking' },
  { title: 'I like sharing ideas and working with people.', area: 'Communication' },
  { title: 'I enjoy making new designs or solutions.', area: 'Creativity' },
  { title: 'I am comfortable working with numbers.', area: 'Numeracy' },
  { title: 'I like learning how technology and systems work.', area: 'Technology' },
]

export default function SkillMatch() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const progress = Math.round((Object.keys(answers).length / questions.length) * 100)
  const score = useMemo(() => Object.values(answers).reduce((total, value) => total + value, 0), [answers])

  return (
    <div className="space-y-6">
      <PageHeader title="Know Your Skills" description="Answer a few simple questions to see suggested career areas." action={<Link to="/student/ai-counsellor" className="rounded-lg border border-[var(--app-border)] px-4 py-2.5 text-sm">Ask for help</Link>} />
      <div className="max-w-3xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between text-sm"><span className="text-[var(--app-muted)]">Assessment progress</span><span>{progress}%</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--app-hover)]"><div className="h-full rounded-full bg-[#246B54]" style={{ width: `${progress}%` }} /></div>
        <div className="mt-6 space-y-6">
          {questions.map((question, index) => (
            <fieldset key={question.title} className="border-b border-[var(--app-border)] pb-5 last:border-0">
              <legend className="font-medium">{index + 1}. {question.title}</legend>
              <p className="mt-1 text-xs text-[var(--app-muted)]">{question.area}</p>
              <div className="mt-3 flex flex-wrap gap-2">{[1, 2, 3, 4, 5].map((value) => <label key={value} className={`cursor-pointer rounded-lg border px-3 py-2 text-sm ${answers[index] === value ? 'border-[var(--app-accent)] bg-[var(--app-accent)]/10 text-[var(--app-accent)]' : 'border-[var(--app-border)] text-[var(--app-muted)]'}`}><input className="sr-only" type="radio" name={`question-${index}`} checked={answers[index] === value} onChange={() => setAnswers((current) => ({ ...current, [index]: value }))} />{value}</label>)}</div>
            </fieldset>
          ))}
        </div>
        {submitted ? (
          <div role="status" className="mt-6 rounded-lg border border-[var(--app-accent)]/20 bg-[var(--app-accent)]/10 p-4">
            <div className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 text-[var(--app-accent)]" size={20} /><div><p className="font-semibold">Assessment complete</p><p className="mt-1 text-sm text-[var(--app-muted)]">Your sample score is {score} out of 25. Consider technology, research and communication-focused career areas.</p><Link className="mt-3 inline-block text-sm font-semibold text-[var(--app-accent)]" to="/student/ai-counsellor">Ask for career help</Link></div></div>
          </div>
        ) : <button type="button" disabled={Object.keys(answers).length !== questions.length} onClick={() => setSubmitted(true)} className="mt-6 rounded-lg bg-[#246B54] px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">Finish assessment</button>}
      </div>
    </div>
  )
}
