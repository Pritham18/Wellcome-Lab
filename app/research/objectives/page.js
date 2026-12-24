import { MapPin, Layers } from 'lucide-react'
import { Intro, Jump } from '@/components/Site'
import research from '@/lib/content/research.json'

export const metadata = { title: 'Project objectives' }
export default function Objectives() {
  return (
    <>
      <Intro
        title="Project objectives"
        description="The team brings residents, researchers, utilities and local governments together to plan for extreme weather and rising energy costs."
        parents={[['/research/thrusts', 'Research']]}
      />
      <section className="wrap page body-grid">
        <div className="reading">
          {research.objectives.map((o, i) => (
            <section key={o.title} className="goal">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{o.title}</h2>
                <p>{o.description}</p>
              </div>
            </section>
          ))}
        </div>
        <aside>
          <img
            className="context-img"
            src="/images/news/bridges-across-the-grid-workshop-2026-1.jpg"
            alt="Participants in a power grid and resilience workshop in Charleston"
          />
          <Jump icon={MapPin} href="/research/study-areas">
            Study areas
          </Jump>
          <Jump icon={Layers} href="/research/thrusts">
            Research areas
          </Jump>
        </aside>
      </section>
    </>
  )
}
