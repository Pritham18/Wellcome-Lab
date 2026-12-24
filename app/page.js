import { ArrowRight } from 'lucide-react'
import { Action, Internal, External, DirectorPhoto } from '@/components/Site'
import { Partner } from '@/components/Media'
import TopicList from '@/components/TopicList'
import StudyMap from '@/components/StudyMap'
import ResearchTabs from '@/components/ResearchTabs'
import aboutContent from '@/lib/content/about.json'
import { news } from '@/lib/news'
import { articleUrl, newsLabel, papers } from '@/lib/catalog'
import toolsContent from '@/lib/content/tools.json'

const { title, partners, grantUrl } = aboutContent
const { platforms } = toolsContent

function StudyPlaces() {
  return (
    <section className="study-places">
      <div>
        <h3>Three study communities</h3>
        <p>
          The team works with communities in two southeastern states. Explore local conditions, state energy
          burden maps and references.
        </p>
        <div className="city-links">
          <Internal href="/research/study-areas/tennessee">
            <strong>Tennessee</strong>
            <span>Knoxville and Chattanooga</span>
            <ArrowRight size={19} />
          </Internal>
          <Internal href="/research/study-areas/south-carolina">
            <strong>South Carolina</strong>
            <span>Charleston</span>
            <ArrowRight size={19} />
          </Internal>
        </div>
      </div>
      <StudyMap />
    </section>
  )
}

function LatestPapers() {
  return (
    <section className="pubs-home">
      {papers.slice(0, 3).map((p) => (
        <article key={p.id} className="front-paper">
          <div className="pub-data">
            <h3>{p.journal}</h3>
            <span>
              {p.year}
              {p.volume && <> &nbsp; / &nbsp; Volume {p.volume}</>}
            </span>
          </div>
          <div className="pub-info">
            <h3>
              <Internal href={p.url}>{p.title}</Internal>
            </h3>
            <p>{p.authors}</p>
          </div>
          <div className="pub-links">
            <External href={p.href}>PDF</External>
            {p.doiUrl && <External href={p.doiUrl}>DOI</External>}
          </div>
        </article>
      ))}
      <div className="bottom-links">
        <Action href="/research/publications">Browse all publications</Action>
      </div>
    </section>
  )
}

function Platforms() {
  return (
    <>
      <section className="tools-home">
        {platforms.map((t) => (
          <article className="platform" key={t.title}>
            <h3>
              <External href={t.links[0].url} className="plat-title">
                {t.title}
              </External>
            </h3>
            <p>{t.description}</p>
          </article>
        ))}
      </section>
      <div className="bottom-links">
        <Action href="/research/data">All data &amp; tools</Action>
        <Action href="/resources">Resource library</Action>
      </div>
    </>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="study-heading">
        <div className="campus-view">
          <img
            src="/images/identity/campus.webp"
            alt="Aerial view of Clemson University’s campus"
            fetchPriority="high"
            width="1344"
            height="768"
          />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">A Wellcome-funded research initiative</div>
            <h1 id="study-heading">Empower Health</h1>
            <p>
              {title
                .replace(' and Microgrid', ' and Microgrid')
                .replace(' and Environmental Health', ' and Environmental Health')}
            </p>
            <div className="actions">
              <Action className="btn" href="/research/thrusts">
                Explore research
              </Action>
              <Internal className="under" href="/research/publications">
                View publications
              </Internal>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap mission" id="overview">
        <div className="mission-copy">
          <h2>Our mission</h2>
          <p>
            We study how home energy upgrades and microgrids affect energy bills, indoor air quality and
            health in low- and moderate-income communities in Tennessee and South Carolina.
          </p>
          <Action href="/about">About the project</Action>
        </div>
        <div className="pi">
          <Internal href="/our-team/chien-fei-chen" aria-label="View Dr. Chien-fei Chen’s profile">
            <DirectorPhoto />
          </Internal>
          <div>
            <div className="meta">Principal investigator</div>
            <h3>
              <Internal href="/our-team/chien-fei-chen">Dr. Chien-fei Chen</Internal>
            </h3>
            <Action href="/about/message">Read message</Action>
          </div>
        </div>
      </section>
      <ResearchTabs>
        <>
          <TopicList />
          <div className="bottom-links">
            <Action href="/research/objectives">Project objectives</Action>
            <Action href="/research/thrusts">All research areas</Action>
          </div>
        </>
        <StudyPlaces />
        <LatestPapers />
        <Platforms />
      </ResearchTabs>
      <section className="wrap home-section news-home">
        <div className="section-title">
          <h2>Latest news</h2>
          <Action href="/resources/news">All news</Action>
        </div>
        <div className="news-grid">
          {news.slice(0, 3).map((n) => (
            <Internal className="news-tile" key={n.slug} href={articleUrl(n)}>
              {(n.thumb || n.bannerImage) && (
                <div className="tile-photo">
                  <img loading="lazy" src={n.thumb || n.bannerImage} alt="" />
                </div>
              )}
              <div className="meta">
                {n.date} <i /> {newsLabel(n)}
              </div>
              <h3>{n.shortTitle || n.title}</h3>
            </Internal>
          ))}
        </div>
      </section>
      <section className="wrap home-section partners-home" id="partners">
        <div className="section-title">
          <h2>Our partners</h2>
          <Action href="/our-team">Meet the team</Action>
        </div>
        <div className="partner-list">
          {partners.map((p, i) => (
            <Partner key={p.name} partner={p} index={i} />
          ))}
        </div>
      </section>
      <section className="grant">
        <div className="wrap grant-inner">
          <img width="72" height="72" src="/images/identity/wellcome.webp" alt="Wellcome" />
          <div>
            <h2>Funded by the Wellcome Trust</h2>
            <p>
              Empower Health is part of the Wellcome program “Advancing climate mitigation policy solutions
              with health co-benefits in G7 countries.”
            </p>
          </div>
          <External href={grantUrl}>Grant 227151/Z/23/Z</External>
        </div>
      </section>
    </>
  )
}
