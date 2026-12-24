import { notFound } from 'next/navigation'
import { papers } from '@/lib/catalog'
import { External, NextLink, Prose, Breadcrumb } from '@/components/Site'
import { ZoomImage } from '@/components/Media'
import Citations from '@/components/Citations'

export function generateStaticParams() {
  return papers.map((p) => ({ id: String(p.id) }))
}
function getPaper(id) {
  return papers.find((p) => String(p.id) === id)
}
export function generateMetadata({ params }) {
  const p = getPaper(params.id)
  if (!p) return {}
  return {
    title: p.title,
    description: p.abstract?.slice(0, 180) || p.source,
    other: {
      citation_title: p.title,
      citation_author: p.authors.split(', '),
      citation_publication_date: String(p.year),
      ...(p.doi ? { citation_doi: p.doi, citation_journal_title: p.journal } : {}),
    },
  }
}
export default function Publication({ params }) {
  const p = getPaper(params.id)
  if (!p) notFound()
  return (
    <article className="wrap page article-page">
      <div className="measure">
        <Breadcrumb parents={[['/research/publications', 'Publications']]} />
        <div className="eyebrow">{p.kind}</div>
        <h1>{p.title}</h1>
        <p className="lead">{p.authors}</p>
        <p className="byline">
          {p.source}
          {p.volume && ' · ' + p.volume + (p.issue ? '(' + p.issue + ')' : '') + ', ' + p.pagination}
        </p>
        <div className="actions">
          <External href={p.href} className="btn">
            View PDF
          </External>
          {p.doiUrl && <External href={p.doiUrl}>DOI {p.doi}</External>}
        </div>
        <Citations paper={p} />
        <div className="reading">
          {p.abstract && (
            <>
              <h2>Abstract</h2>
              <Prose text={p.abstract} />
            </>
          )}
          {p.figure && (
            <figure>
              <ZoomImage src={p.figure.src} alt={p.figure.caption} />
              <figcaption>
                {p.figure.caption}{' '}
                <External className="source" href={p.href}>
                  Full text
                </External>
              </figcaption>
            </figure>
          )}
          <NextLink href="/research/publications" label="Research">
            Browse all publications
          </NextLink>
        </div>
      </div>
    </article>
  )
}
