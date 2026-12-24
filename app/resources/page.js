import { Intro, Action } from '@/components/Site'
import Directory from '@/components/Directory'
import library from '@/lib/content/resources.json'
import { resources } from '@/lib/catalog'
export const metadata = { title: 'Resource library' }
export default function Resources() {
  const rows = resources.map((r) => ({
    title: r.title,
    url: r.url,
    path: r.path,
    description: r.description,
    host: r.host,
    groups: r.categories.map((c) => library.categories.indexOf(c)),
    search: [
      r.title,
      r.description,
      r.host,
      ...r.keywords,
      ...r.more.flatMap((m) => [m.title, m.description]),
    ].join(' '),
  }))
  return (
    <>
      <Intro
        title="Resource library"
        description="Find public datasets, energy programs and organizations that work with communities."
      >
        <Action href="/research/data">Data &amp; tools</Action>
        <Action href="/resources/indoor-air-guide">Indoor air guide</Action>
      </Intro>
      <Directory type="resources" filters={library.categories} rows={rows} />
    </>
  )
}
