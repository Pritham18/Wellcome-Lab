import { Intro } from '@/components/Site'
import Directory from '@/components/Directory'
import { papers } from '@/lib/catalog'
export const metadata = { title: 'Publications' }
const kinds = ['Research paper', 'Report', 'Conference paper']

export default function Publications() {
  const rows = papers.map((p) => ({
    title: p.title,
    source: p.source,
    authors: p.authors,
    abstract: p.abstract || '',
    url: p.url,
    href: p.href,
    doiUrl: p.doiUrl,
    groups: [kinds.indexOf(p.kind)],
    search: [p.title, p.authors, p.journal, p.abstract, p.year, p.doi, p.date].join(' '),
  }))
  return (
    <>
      <Intro
        title="Publications"
        description="Find papers, conference presentations and reports by author or subject."
      />
      <Directory
        type="publications"
        filters={['Research papers', 'Reports', 'Conference papers']}
        rows={rows}
      />
    </>
  )
}
