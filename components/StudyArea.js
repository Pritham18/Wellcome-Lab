import { Database } from 'lucide-react'
import research from '@/lib/content/research.json'
import tools from '@/lib/content/tools.json'
import { Intro, External, Internal, Jump, Fold, List, Prose } from './Site'
import StudyMap from './StudyMap'
import StudyReferences from './StudyReferences'
import { ZoomImage } from './Media'

export default function StudyArea({ area = research.areas[0] }) {
  const isSC = area.id === 'south-carolina'
  const state = area.name.replace(/^State of /, '')
  return (
    <>
      <Intro
        title="Study areas"
        description="We study Knoxville and Chattanooga in Tennessee and Charleston in South Carolina."
        parents={[['/research/thrusts', 'Research']]}
      />
      <div className="wrap page body-grid">
        <section className="reading">
          <nav className="tabs" aria-label="Select study area">
            {research.areas.map((d) => (
              <Internal
                key={d.id}
                className="pill"
                href={'/research/study-areas/' + d.id}
                aria-current={area.id === d.id ? 'page' : undefined}
              >
                {d.name.replace(/^State of /, '')}
              </Internal>
            ))}
          </nav>
          <h2>{isSC ? 'Charleston, South Carolina' : 'Knoxville and Chattanooga, Tennessee'}</h2>
          <p>
            {isSC
              ? 'Rising seas, flooding and hurricanes strain power systems along the coast. Our team looks at how these pressures interact with housing costs and household income.'
              : 'The Tennessee study includes Knoxville and Chattanooga. In Knoxville, where the team has documented local conditions, housing quality, travel costs and electricity bills all affect household budgets.'}
          </p>
          <Fold title="Key challenges" open>
            <List items={area.challenges} />
          </Fold>
          <Fold title="State overview">
            {area.overviewParagraphs.map((p, i) => (
              <Prose key={i} text={p} />
            ))}
            <ZoomImage src={area.mapImage} alt={state + ' energy burden map'} />
            <p>{area.broaderImpact}</p>
          </Fold>
          <Fold title={isSC ? 'Charleston community profile' : 'Knoxville community profile'}>
            {area.focalCommunity.paragraphs.map((p, i) => (
              <Prose key={i} text={p} />
            ))}
          </Fold>
          <Fold title="Study references">
            <StudyReferences />
          </Fold>
        </section>
        <aside>
          <StudyMap selected={state} />
          <h3>Explore the data</h3>
          <External href={area.mapImage} className="related">
            View {state} map
          </External>
          <External href={tools.sources[1].links[0].url} className="related">
            Energy affordability data
          </External>
          <Jump icon={Database} href="/research/data">
            More data &amp; tools
          </Jump>
        </aside>
      </div>
    </>
  )
}
