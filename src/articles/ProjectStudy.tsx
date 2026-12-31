import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import { investigatorContent } from '../ai-ticket-investigator-i18n'
import { omnichannelContent } from '../omnichannel-inventory-i18n'
import { modernizationContent } from '../tool-modernization-i18n'
import { articleRegistry } from './registry'

export function Investigator() {
  return <Study id="ai-ticket-investigator" data={investigatorContent.en} />
}
export function Omnichannel() {
  return <Study id="omnichannel-inventory" data={omnichannelContent.en} />
}
export function Modernization() {
  return <Study id="tool-modernization" data={modernizationContent.en} />
}

function Shelf() {
  const [reserved, setReserved] = useState(6)
  return (
    <div className="rounded-xl border border-border p-5 my-6">
      <label htmlFor="reserve" className="font-medium">
        Example shelf · 20 units
      </label>
      <div className="flex gap-1 my-5" aria-hidden>
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={
              'flex-1 h-10 rounded-sm transition-colors ' + (i < reserved ? 'bg-amber-400' : 'bg-primary')
            }
          />
        ))}
      </div>
      <input
        id="reserve"
        type="range"
        min="0"
        max="20"
        value={reserved}
        className="w-full accent-primary"
        onChange={(e) => setReserved(Number(e.target.value))}
        aria-label="Units reserved for walk-in customers"
      />
      <output className="flex flex-wrap justify-between gap-2 text-sm mt-2">
        <span>{reserved} reserved for walk-ins</span>
        <span>{20 - reserved} available online</span>
      </output>
    </div>
  )
}

function Study({ id, data }: { id: string; data: typeof investigatorContent.en }) {
  const [step, select] = useState(0)
  const { workflow, impact } = data.sections
  const s = articleRegistry.find((a) => a.id === id)!.summary!
  return (
    <article className="max-w-4xl mx-auto px-6 py-14 md:py-20">
      <Link to="/#projects" className="inline-flex items-center text-sm gap-1 text-primary hover:underline">
        <ChevronLeft size={16} /> All projects
      </Link>
      <p className="mt-12 text-sm text-muted-foreground">
        {s.org} · {s.period}
      </p>
      <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tight mt-3">{data.header.h1}</h1>
      <p className="text-xl text-muted-foreground my-6 leading-relaxed">{data.header.subtitle}</p>
      <dl className="grid grid-cols-3 gap-3 border-y border-border py-6">
        {s.stats.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-muted-foreground">{m.label}</dt>
            <dd className="text-xl sm:text-3xl font-bold text-primary">{m.value}</dd>
          </div>
        ))}
      </dl>
      <section id="workflow" className="mt-14 scroll-mt-20">
        <h2 className="font-display text-3xl font-bold">{workflow.title}</h2>
        <div className="flex flex-wrap items-center gap-1 sm:gap-2 my-6">
          {workflow.steps.map((item, i) => (
            <div key={item.label} className="flex sm:gap-2 items-center">
              {i > 0 && <ArrowRight className="hidden sm:block text-muted-foreground" size={15} />}
              <button
                type="button"
                aria-pressed={step === i}
                onClick={() => select(i)}
                aria-controls={'stage-' + i}
                className="rounded-full border border-border px-2 sm:px-4 py-2 text-xs sm:text-sm hover:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {item.label}
              </button>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {workflow.steps.map((item, i) => (
            <div
              key={item.label}
              id={'stage-' + i}
              className={
                'border-l-2 py-3 pl-5 transition-colors ' +
                (step === i ? 'border-primary bg-primary/5' : 'border-border text-muted-foreground')
              }
            >
              <h3 className="font-semibold mb-1">
                0{i + 1} · {item.label}
              </h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
        {id === 'omnichannel-inventory' && <Shelf />}
        {id === 'ai-ticket-investigator' && (
          <aside className="mt-6 rounded-xl border border-border p-5 bg-card" aria-live="polite">
            <h3 className="text-xs uppercase tracking-widest text-primary font-bold">
              Fictional example · delayed inventory updates
            </h3>
            <p className="mt-2">
              {
                [
                  'A Sev-2 ticket includes a screenshot. The workflow extracts the error message and removes the customer email.',
                  'Queue depth rose just after a release. The investigator retrieves a runbook for delayed consumers and a prior incident with similar symptoms.',
                  'The top hypothesis is a stalled consumer. A traffic spike ranks lower because incoming volume stayed steady. The engineer gets the evidence for both.',
                  'Slack alerts the on-call engineer. They check consumer health before sharing a conclusion with the customer.',
                ][step]
              }
            </p>
          </aside>
        )}
      </section>
      <section id="impact" className="mt-12 scroll-mt-20">
        <h2 className="font-display text-3xl font-bold mb-4">{impact.title}</h2>
        {id === 'ai-ticket-investigator' && (
          <figure className="p-5 rounded-xl bg-card border border-border my-5">
            <figcaption className="mb-4 font-medium">Root-cause precision · 136 labeled tickets</figcaption>
            {[62, 89].map((n, i) => (
              <div key={n} className="grid grid-cols-[5rem_1fr_3rem] items-center gap-2 py-2 text-sm">
                <span>{i ? 'Tuned' : 'Baseline'}</span>
                <div className="rounded-full bg-muted">
                  <div
                    className={'rounded-full h-3 ' + (i ? 'bg-primary' : 'bg-muted-foreground')}
                    style={{ width: n + '%' }}
                  />
                </div>
                <strong>{n}%</strong>
              </div>
            ))}
          </figure>
        )}
        {id === 'tool-modernization' && (
          <figure className="my-6 rounded-xl border border-border p-5">
            <figcaption className="font-semibold mb-3">
              Application performance · baseline indexed to 100
            </figcaption>
            {[100, 149].map((v, i) => (
              <div className="my-3" key={v}>
                <div className="text-sm mb-1">
                  {i ? 'After optimization' : 'Before optimization'} · {v}
                </div>
                <div
                  className={'h-3 rounded-full ' + (i ? 'bg-primary' : 'bg-muted-foreground')}
                  style={{ width: (v / 149) * 100 + '%' }}
                />
              </div>
            ))}
          </figure>
        )}
        <p className="text-lg leading-relaxed">{impact.text}</p>
      </section>
      <Link className="inline-flex items-center gap-2 mt-12 text-primary hover:underline" to="/#projects">
        Explore more projects <ArrowRight size={18} />
      </Link>
    </article>
  )
}
