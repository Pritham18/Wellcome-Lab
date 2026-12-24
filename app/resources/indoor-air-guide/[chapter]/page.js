import IndoorAirGuide from '@/components/IndoorAirGuide'
import { chapters } from '@/lib/catalog'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return chapters.slice(1).map((c, i) => ({ chapter: String(i + 1) }))
}
export const dynamicParams = false
export function generateMetadata({ params }) {
  return { title: chapters[Number(params.chapter)]?.title }
}
export default function ChapterPage({ params }) {
  const index = Number(params.chapter)
  if (!index || !chapters[index]) notFound()
  return <IndoorAirGuide index={index} />
}
