import { Intro } from '@/components/Site'
import Directory from '@/components/Directory'
import { news } from '@/lib/news'
import { newsLabel, newsCategories, articleUrl, extractText } from '@/lib/catalog'

export const metadata = { title: 'News' }
export default function NewsPage() {
  const rows = news.map((n) => ({
    url: articleUrl(n),
    image: n.thumb || n.bannerImage || '',
    date: n.date,
    title: n.title,
    preview: n.preview,
    label: newsLabel(n),
    groups: [newsCategories.indexOf(n.category)],
    search: [n.title, n.category, n.preview, n.date, extractText(n.body)].join(' '),
  }))
  return (
    <>
      <Intro
        title="News"
        description="Fieldwork, publications, events and recognition from the Empower Health team."
      />
      <Directory
        type="news"
        filters={['Project updates', 'Research updates', 'Events', 'Recognition']}
        rows={rows}
      />
    </>
  )
}
