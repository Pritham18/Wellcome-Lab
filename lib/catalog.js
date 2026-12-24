import { categories, getTeamByCategory } from '@/lib/teamData'
import { thrusts } from '@/lib/thrustsData'
import research from './content/research.json'
import publications from './content/publications.json'
import resourcesContent from './content/resources.json'
import toolsContent from './content/tools.json'
import { iaqMaterials } from '@/app/resources/iaq-booklet-data'

const { records } = resourcesContent
const { platforms, sources } = toolsContent

export const team = categories.flatMap((group) => getTeamByCategory(group.id))
export const papers = publications.map((p) => ({
  ...p,
  url: '/research/publications/' + p.id,
  doiUrl: p.doi ? 'https://doi.org/' + p.doi : null,
  source: p.journal + (p.kind === 'Conference paper' ? '' : ' · ' + p.year),
}))
export const topics = thrusts.map((t) => {
  const extra = research.topics[t.slug]
  return {
    ...t,
    url: '/research/thrusts/' + t.slug,
    label: extra?.label || t.title,
    question: extra?.question || t.subtitle,
    related: (extra?.paperIds || []).map((id) => papers.find((p) => p.id === id)).filter(Boolean),
  }
})
export const resources = records.map((r) => ({
  ...r,
  path: '/resources/library/' + r.slug,
  host: r.url.startsWith('/') ? 'Project PDF' : new URL(r.url).hostname.replace(/^www\./, ''),
}))
export const tools = [...platforms, ...sources]
export const chapters = iaqMaterials.subcategories.map((c, i) => ({
  ...c,
  title: i ? c.label.replace(/^\d+\.\s*/, '') : 'Healthy Home, Healthy Breathing',
  url: '/resources/indoor-air-guide' + (i ? '/' + i : ''),
}))
export const newsCategories = ['Project Updates', 'Research Updates', 'Workshops / Seminars', 'Recognition']
export const newsLabel = (n) =>
  ['Project', 'Research', 'Events', 'Recognition'][newsCategories.indexOf(n.category)] || n.category
export const articleUrl = (n) => '/resources/news/' + n.slug
export const personUrl = (m) => '/our-team/' + m.slug
export function extractText(node) {
  if (!node) return ''
  if (Array.isArray(node)) return node.map(extractText).join(' ')
  if (typeof node === 'string') return node
  return extractText(node.props?.children) || node.props?.alt || ''
}
