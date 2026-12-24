import { notFound } from 'next/navigation'
import { resources } from '@/lib/catalog'
import { Breadcrumb, External, NextLink, Fold, Prose } from '@/components/Site'

export function generateStaticParams() {
  return resources.map(({ slug }) => ({ slug }))
}
export function generateMetadata({ params }) {
  const r = resources.find((r) => r.slug === params.slug)
  return r ? { title: r.title, description: r.description } : {}
}
export default function Resource({ params }) {
  const r = resources.find((r) => r.slug === params.slug)
  if (!r) notFound()
  return (
    <article className="wrap page article-page">
      <div className="measure">
        <Breadcrumb parents={[['/resources', 'Resources']]} />
        <div className="eyebrow">{r.subhead}</div>
        <h1>{r.title}</h1>
        <p className="lead">{r.description}</p>
        <div className="actions">
          <External className="btn" href={r.url}>
            {r.url.startsWith('/') ? 'View PDF' : 'Visit ' + r.host}
          </External>
        </div>
        <div className="reading">
          {r.more.map((o, i) => (
            <Fold key={i} title={o.title}>
              <Prose text={o.description} />
            </Fold>
          ))}
          <NextLink href="/resources" label="Browse">
            Resource library
          </NextLink>
        </div>
      </div>
    </article>
  )
}
