import StudyArea from '@/components/StudyArea'
import { notFound } from 'next/navigation'
import research from '@/lib/content/research.json'
export function generateStaticParams() {
  return research.areas.map((a) => ({ state: a.id }))
}
export function generateMetadata({ params }) {
  const area = research.areas.find((a) => a.id === params.state)
  return area ? { title: area.name + ' · Study areas' } : {}
}
export default function StatePage({ params }) {
  const area = research.areas.find((a) => a.id === params.state)
  if (!area) notFound()
  return <StudyArea area={area} />
}
