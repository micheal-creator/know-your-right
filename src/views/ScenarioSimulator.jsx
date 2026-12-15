import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { SCENARIOS } from '../data/scenarios.js'
import { cn } from '../lib/format.js'

export default function ScenarioSimulator() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id)
  const [answer, setAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const scenario = SCENARIOS.find((s) => s.id === scenarioId)

  function pick(optionId) {
    setAnswer(optionId)
    setShowFeedback(true)
  }

  function reset() {
    setAnswer(null)
    setShowFeedback(false)
  }

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="HelpCircle" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[18px] font-bold text-ink">Know Your Rights Quiz</h1>
            <p className="text-sm text-muted">Practise real situations so you respond calmly and lawfully.</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setScenarioId(s.id)
                reset()
              }}
              className={cn(
                'tap whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                scenarioId === s.id
                  ? 'border-forest text-forest'
                  : 'border-line text-muted hover:border-forest hover:text-forest',
              )}
            >
              {s.title}
            </button>
          ))}
        </div>
      </header>

      <section className="space-y-4">
        <div className="card p-5 border-t-2 border-forest">
          <p className="font-heading text-[16px] font-bold text-ink mb-3">{scenario.situation}</p>

          <div className="space-y-2">
            {scenario.options.map((opt) => {
              const selected = answer === opt.id
              const correct = opt.correct
              const revealed = showFeedback
              const base =
                'tap flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed transition-all duration-200'
              let cls = base
              if (revealed) {
                if (correct && selected) cls += ' bg-accent/10 border-accent text-accent'
                else if (selected && !correct) cls += ' bg-danger/10 border-danger text-danger'
                else if (correct) cls += ' border-accent/50 text-muted'
                else cls += ' border-line/50 text-muted'
              } else if (selected) {
                cls += ' border-accent bg-accent/5'
              }
              return (
                <button
                  key={opt.id}
                  onClick={() => pick(opt.id)}
                  className={cls}
                  aria-pressed={selected ? 'true' : 'false'}
                >
                  <span className="font-semibold">{opt.id.toUpperCase()}.</span>
                  <span className="min-w-0">{opt.text}</span>
                </button>
              )
            })}
          </div>

          {revealed && answer !== null && (
            <div className="mt-4 pt-4 border-t border-line">
              <div className="flex gap-2 mb-2">
                <span className="shrink-0 grid h-8 w-8 place-items-center rounded-full text-white font-bold text-[12px]">
                  {scenario.options.find((o) => o.id === answer)?.correct ? '✓' : '✗'}
                </span>
                <span className={cn('text-sm font-semibold', answerCorrect() ? 'text-accent' : 'text-danger')}>
                  {answerCorrect() ? 'Correct!' : 'Not quite.'}
                </span>
              </div>
              <p className="text-sm text-ink leading-relaxed">
                {scenario.options.find((o) => o.id === answer)?.feedback}
              </p>
              <div className="mt-3 p-3 rounded-xl bg-accent-soft border border-accent/30">
                <p className="text-xs font-semibold text-forest uppercase tracking-wider mb-1">
                  The right behind this
                </p>
                <p className="text-[13px] text-forest leading-relaxed">{scenario.right}</p>
              </div>
            </div>
          )}

          {revealed && (
            <button onClick={reset} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-accent underline-offset-2 hover:underline">
              Try another <Icon name="RefreshCw" size={14} strokeWidth={2} />
            </button>
          )}
        </div>
      </section>

      <div className="p-4 border-t border-line text-xs text-faint text-center">
        These are teaching scenarios, not legal advice. For real help, <Link to="/hire" className="text-accent font-semibold underline-offset-2 hover:underline">connect to a lawyer</Link>.
      </div>
    </div>
  )

  function answerCorrect() {
    const opt = scenario.options.find((o) => o.id === answer)
    return opt ? opt.correct : false
  }
}
