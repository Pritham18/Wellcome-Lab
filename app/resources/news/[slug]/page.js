import { notFound } from 'next/navigation'
import { Wind } from 'lucide-react'
import { news } from '@/lib/news'
import { Breadcrumb, NextLink, Jump } from '@/components/Site'
import { ZoomImage } from '@/components/Media'
import SeminarDetails from '@/components/SeminarDetails'

export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }))
}
export function generateMetadata({ params }) {
  const n = news.find((n) => n.slug === params.slug)
  return n ? { title: n.title, description: n.preview } : {}
}
export default function NewsArticle({ params }) {
  const n = news.find((n) => n.slug === params.slug)
  if (!n) notFound()
  return (
    <article className="wrap page article-page">
      <div className="measure">
        <Breadcrumb parents={[['/resources/news', 'News']]} />
        <div className="meta">
          {n.date} <i /> {n.category}
        </div>
        <h1>{n.title}</h1>
        {n.showIntro && <p className="lead">{n.preview}</p>}
        <div className="reading article-body">
          {n.bannerImage && !n.inset && <ZoomImage src={n.bannerImage} alt={n.bannerAlt || n.title} />}
          {n.body}
          {n.id === 6 && <SeminarDetails />}
          {n.id === 13 && (
            <Jump icon={Wind} href="/resources/indoor-air-guide">
              Read the indoor air guide
            </Jump>
          )}
          <NextLink href="/resources/news" label="Explore">
            All news
          </NextLink>
        </div>
      </div>
    </article>
  )
}
