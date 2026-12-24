import { notFound } from 'next/navigation'
import { Wind, Database } from 'lucide-react'
import { topics } from '@/lib/catalog'
import { Breadcrumb, Fold, External, Related, NextLink, Jump, Action, List, Prose } from '@/components/Site'
import { ZoomImage } from '@/components/Media'

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }))
}
export function generateMetadata({ params }) {
  const t = topics.find((t) => t.slug === params.slug)
  return t ? { title: t.title, description: t.subtitle } : {}
}
function figures(data) {
  if (!data || typeof data !== 'object') return []
  if (data.src) return [data]
  return Object.values(data).flatMap(figures)
}
export default function ResearchArea({ params }) {
  const i = topics.findIndex((t) => t.slug === params.slug)
  if (i < 0) notFound()
  const t = topics[i],
    next = topics[i + 1],
    materials = figures(t)
  return (
    <>
      <section className="detail-lead">
        <div className="wrap">
          <Breadcrumb parents={[['/research/thrusts', 'Research areas']]} />
          <div className="thrust">
            <div className="eyebrow">Research area {String(t.number).padStart(2, '0')}</div>
            <h1>{t.label}</h1>
            <p className="lead">{t.question}</p>
          </div>
        </div>
      </section>
      <section className="wrap page body-grid">
        <div className="reading">
          <h2>{t.title}</h2>
          <p>{t.overview.replace(/^Thrust \d+ /, 'This research area ')}</p>
          <Fold title="What we investigate" open>
            <List items={t.researchFocus} />
          </Fold>
          <Fold title="Current work">
            <Prose text={t.currentWork} />
          </Fold>
          <Fold title="Policy implications">
            <Prose text={t.policyRelevance} />
          </Fold>
          {materials.length > 0 && (
            <Fold title="Figures & materials">
              {materials.map((f, j) => (
                <figure key={j}>
                  <ZoomImage src={f.src} alt={f.alt || f.label || f.caption} />
                  <figcaption>
                    <External className="source" href={f.src}>
                      {f.caption || f.label || f.alt}
                    </External>
                  </figcaption>
                </figure>
              ))}
              {t.imageCaption && <p>{t.imageCaption}</p>}
              {t.timeSeriesSection?.groupCaption && <p>{t.timeSeriesSection.groupCaption}</p>}
            </Fold>
          )}
          <NextLink href={next?.url || '/research/thrusts'} label={next ? 'Next research area' : 'Browse'}>
            {next?.label || 'All research areas'}
          </NextLink>
        </div>
        <aside>
          <h3>Related publications</h3>
          {t.related.map((p) => (
            <Related key={p.id} href={p.url}>
              {p.title}
            </Related>
          ))}
          <div className="pad-top">
            <Action href="/research/publications">All publications</Action>
          </div>
          {[0, 2, 4].includes(i) ? (
            <Jump icon={Wind} href="/resources/indoor-air-guide">
              Indoor air guide
            </Jump>
          ) : (
            <Jump icon={Database} href="/research/data">
              Data &amp; tools
            </Jump>
          )}
        </aside>
      </section>
    </>
  )
}
