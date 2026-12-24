import { ClipboardList, UsersRound, Layers } from 'lucide-react'
import { Internal, Action, External, Jump, Fold, Breadcrumb, DirectorPhoto } from '@/components/Site'
import aboutContent from '@/lib/content/about.json'

const { partners, title, grantUrl } = aboutContent

export const metadata = { title: 'About Empower Health' }
export default function About() {
  return (
    <>
      <section className="detail-lead">
        <div className="wrap">
          <Breadcrumb />
          <div className="split">
            <div>
              <div className="eyebrow">Clemson University</div>
              <h1>About Empower Health</h1>
              <p className="lead">
                Our team studies how home energy systems affect indoor air quality, health and household
                costs in the southeastern United States.
              </p>
            </div>
            <img
              className="campus"
              src="/images/partners/cic-hero.jpg"
              alt="Students at the Clemson University Charleston Innovation Campus"
            />
          </div>
        </div>
      </section>
      <div className="wrap page body-grid">
        <article className="reading">
          <h2 id="mission">The project</h2>
          <p>
            Empower Health is a community-centered research initiative at Clemson University. We work with
            low- and moderate-income communities in Tennessee and South Carolina to understand how energy
            use affects health.
          </p>
          <p>
            Residents, local governments and utilities help shape the research. They help identify local
            priorities for weatherization, electrification and community microgrids.
          </p>
          <p className="project-motto">
            Shape the Future of Environmental Health — Through Practice, Policy, and Partnership
          </p>
          <h2 id="approach">Our approach</h2>
          <p>
            Our team pairs in-home air monitoring with surveys and interviews. We use what residents tell us
            alongside energy and health data to assess how home improvements and local power systems
            perform.
          </p>
          <div className="about-director" id="team">
            <Internal href="/our-team/chien-fei-chen" aria-label="Principal investigator">
              <DirectorPhoto />
            </Internal>
            <div>
              <h3>Dr. Chien-fei Chen</h3>
              <Action href="/about/message">Read the principal investigator’s message</Action>
            </div>
          </div>
          <Fold title="Project partners" id="partners" open>
            {partners.map((p) => (
              <External key={p.name} href={p.url} className="related">
                {p.name}
              </External>
            ))}
          </Fold>
          <Fold title="Project title & funding">
            <p>
              <em>{title}</em>
            </p>
            <p>
              The Wellcome Trust funds Empower Health through its program “Advancing climate mitigation
              policy solutions with health co-benefits in G7 countries” (227151/Z/23/Z).
            </p>
            <External href={grantUrl}>Wellcome grant record</External>
          </Fold>
        </article>
        <aside>
          <h3>Explore the project</h3>
          <Jump icon={ClipboardList} href="/research/objectives">
            Project objectives
          </Jump>
          <Jump icon={UsersRound} href="/our-team">
            Meet the team
          </Jump>
          <Jump icon={Layers} href="/research/thrusts">
            Research areas
          </Jump>
          <h3 className="pad-top">Contact</h3>
          <p>
            Clemson University
            <br />
            Department of Sociology, Anthropology &amp; Criminal Justice
          </p>
          <External href="mailto:liaow@clemson.edu">liaow@clemson.edu</External>
          <a
            className="institution"
            href="https://www.clemson.edu"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/images/partners/clemson.png" alt="Clemson University" />
          </a>
        </aside>
      </div>
    </>
  )
}
