import {
  team,
  topics,
  papers,
  tools,
  resources,
  chapters,
  articleUrl,
  personUrl,
  extractText,
} from '@/lib/catalog'
import { news } from '@/lib/news'
import aboutContent from '@/lib/content/about.json'
import researchContent from '@/lib/content/research.json'
import { normalize } from '@/lib/match'

const { partners } = aboutContent
const { areas } = researchContent

export const dynamic = 'force-static'

export function GET() {
  const index = []
  function add(url, name, kind, tags = '', body = '') {
    index.push({
      url,
      name,
      kind,
      title: normalize(name),
      tags: normalize(kind + ' ' + tags),
      text: normalize(body),
    })
  }
  for (const [url, name, keywords] of [
    ['/research/thrusts', 'Research areas', 'thrusts questions'],
    ['/research/publications', 'Publications', 'papers journals conference reports'],
    ['/research/data', 'Data & tools', 'maps datasets data sources platforms'],
    [
      '/resources/indoor-air-guide',
      'Indoor air guide',
      'healthy home healthy breathing booklet families IAQ pregnancy',
    ],
    ['/resources', 'Resource library', 'sources organizations websites links'],
    ['/research/study-areas', 'Study areas', 'regions communities'],
    ['/our-team', 'Our team', 'people collaborators staff'],
    ['/resources/news', 'News', 'updates events seminars recognition'],
    ['/research/objectives', 'Project objectives', 'goals'],
    ['/about/message', 'Message from Dr. Chien-fei Chen', 'from the principal investigator'],
    ['/about', 'About Empower Health', 'contact email funder funding wellcome partners mission about us'],
  ])
    add(
      url,
      name,
      'Page',
      keywords,
      url === '/about' ? partners.map((p) => p.name).join(' ') + ' liaow@clemson.edu' : '',
    )
  topics.forEach((t) =>
    add(
      t.url,
      t.label,
      'Research area',
      t.title + ' ' + t.keyThemes.join(' '),
      [...t.researchFocus, t.currentWork, t.overview, t.policyRelevance].join(' '),
    ),
  )
  areas.forEach((a) =>
    add(
      '/research/study-areas/' + a.id,
      a.id === 'tennessee' ? 'Knoxville and Chattanooga, Tennessee' : a.focalCommunity.title,
      'Study area',
      '',
      a.overviewParagraphs.join(' '),
    ),
  )
  papers.forEach((p) =>
    add(p.url, p.title, 'Publication', [p.authors, p.source, p.doi].join(' '), p.abstract),
  )
  chapters.slice(1).forEach((c) => add(c.url, c.title, 'Indoor air guide', '', JSON.stringify(c.blocks)))
  team.forEach((m) =>
    add(
      personUrl(m),
      m.name,
      'Team',
      [m.roleLabel, m.affiliation, m.education, ...(m.researchInterests || [])].filter(Boolean).join(' '),
      m.bio,
    ),
  )
  tools.forEach((t, i) =>
    add(
      '/research/data#tool-' + i,
      t.title,
      'Data & tools',
      '',
      [t.description, t.coverage, t.period].join(' '),
    ),
  )
  news.forEach((n) =>
    add(articleUrl(n), n.title, 'News', n.category + ' ' + n.date, n.preview + ' ' + extractText(n.body)),
  )
  resources.forEach((r) =>
    add(
      r.path,
      r.title,
      'Resource',
      r.host,
      [
        ...r.categories,
        ...r.keywords,
        r.description,
        ...r.more.flatMap((m) => [m.title, m.description]),
      ].join(' '),
    ),
  )
  return Response.json(index)
}
