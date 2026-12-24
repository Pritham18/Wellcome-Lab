import { ArrowUpRight } from 'lucide-react'
import { topics } from '@/lib/catalog'
import { Internal } from './Site'

export default function TopicList({ className = '' }) {
  return (
    <div className={'topics ' + className}>
      {topics.map((t) => (
        <Internal key={t.slug} className="topic-card" href={t.url}>
          <span className="seq">{String(t.number).padStart(2, '0')}</span>
          <div>
            <h3>{t.label}</h3>
            <p>{t.question}</p>
          </div>
          <ArrowUpRight size={23} />
        </Internal>
      ))}
    </div>
  )
}
