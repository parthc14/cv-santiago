import { useState } from 'react'
import { barcodeAsinContent } from '../barcode-asin-i18n'

export default function BarcodeAsin() {
  const t = barcodeAsinContent['en']
  const [transferred, setTransferred] = useState(false)

  return (
    <article className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Header */}
        <header className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{t.header.h1}</h1>
          <p className="text-lg text-muted-foreground">{t.header.subtitle}</p>
        </header>

        {/* Overview */}
        <section id="overview" className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">{t.sections.overview.title}</h2>
          <div className="space-y-4 text-muted-foreground">
            {t.sections.overview.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <figure className="mb-12 border border-border rounded-xl p-6">
          <figcaption className="font-semibold">Example catalog merge · 12 units</figcaption>
          {['Discontinued ASIN', 'Replacement ASIN'].map((label, i) => {
            const count = Number(transferred) === i ? 12 : 0
            return (
              <div key={label} className="mt-4 text-sm">
                {label} · {count}
                <div className="bg-muted rounded-full mt-2">
                  <div
                    className="h-3 bg-primary rounded-full motion-safe:transition-[width] motion-safe:duration-700"
                    style={{ width: count ? '100%' : '0%' }}
                  />
                </div>
              </div>
            )
          })}
          <button
            className="mt-5 rounded-full bg-primary text-primary-foreground px-4 py-2"
            onClick={() => setTransferred(!transferred)}
          >
            {transferred ? 'Reset example' : 'Run inventory transfer'}
          </button>
        </figure>
        {/* Impact Metrics */}
        <section id="impact" className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">{t.sections.impact.title}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.sections.impact.metrics.map((metric, i) => (
              <div key={i} className="p-6 rounded-lg bg-card border border-border">
                <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                <div className="font-semibold mb-2">{metric.label}</div>
                <div className="text-sm text-muted-foreground">{metric.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">{t.sections.architecture.title}</h2>
          <ul className="space-y-3 text-muted-foreground">
            {t.sections.architecture.content.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Leadership */}
        <section id="leadership" className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">{t.sections.leadership.title}</h2>
          <ul className="space-y-3 text-muted-foreground">
            {t.sections.leadership.items.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-primary mt-1">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6">{t.sections.technologies.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {t.sections.technologies.categories.map((cat, i) => (
              <div key={i}>
                <h3 className="font-semibold mb-3">{cat.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech, j) => (
                    <span key={j} className="px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="font-display text-2xl font-bold mb-6">{t.faq.title}</h2>
          <div className="space-y-6">
            {t.faq.items.map((item, i) => (
              <div key={i} className="pb-6 border-b border-border last:border-b-0">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
