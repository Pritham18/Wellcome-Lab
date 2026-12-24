import { notFound } from 'next/navigation'
import { papers, team } from '@/lib/catalog'
import { normalize } from '@/lib/match'
import { Avatar } from '@/components/Media'
import { Breadcrumb, Prose, List, Related, Fold, NextLink, External } from '@/components/Site'

export function generateStaticParams() {
  return team.map(({ slug }) => ({ slug }))
}
export function generateMetadata({ params }) {
  const member = team.find((m) => m.slug === params.slug)
  return member ? { title: member.name, description: member.affiliation } : {}
}
export default function Profile({ params }) {
  const m = team.find((m) => m.slug === params.slug)
  if (!m) notFound()
  const name = normalize(m.name.split(',')[0])
  const publications = papers.filter((p) => p.authors.split(', ').some((a) => normalize(a) === name))
  const showInterests = Boolean(m.researchInterests?.length)
  const backToTeam = (
    <NextLink href="/our-team" label="Explore">
      All team members
    </NextLink>
  )
  return (
    <>
      <div className="wrap profile">
        <Breadcrumb parents={[['/our-team', 'Our team']]} />
        <div className={m.education ? 'profile-info profile-education' : 'profile-info'}>
          <Avatar name={m.name} photo={m.photo} />
          <div>
            <div className="eyebrow">
              {m.education ? (
                <span>{m.roleLabel} · {m.affiliation}</span>
              ) : m.roleLabel}
            </div>
            <h1>{m.name}</h1>
            <p className="lead">{m.education || m.affiliation}</p>
          </div>
        </div>
      </div>
      <div className={'wrap body-grid page' + (showInterests ? ' research-profile' : '')}>
        <article className="reading">
          <h2>{showInterests ? 'About' : 'Biography'}</h2>
          <Prose text={m.bio} />
          {m.expandedBio && (
            <Fold title="Research & leadership">
              <Prose text={m.expandedBio} />
              <Prose text={m.leadershipImpact} />
            </Fold>
          )}
          {m.selectedContributions && (
            <Fold title="Selected contributions">
              <List items={m.selectedContributions} />
            </Fold>
          )}
          {publications.length > 0 && (
            <Fold title="Project publications">
              {publications.map((p) => (
                <Related key={p.id} href={p.url}>
                  {p.title}
                </Related>
              ))}
            </Fold>
          )}
          {!showInterests && backToTeam}
        </article>
        <aside>
          {showInterests ? (
            <>
              <h2>Research Interests</h2>
              <List items={m.researchInterests} />
            </>
          ) : (
            <>
              <h3>Affiliations &amp; roles</h3>
              <List items={m.titles} />
            </>
          )}
          {m.highlights?.length > 0 && (
            <>
              <h3>Highlights</h3>
              <List items={m.highlights} />
            </>
          )}
          {m.externalLink && <External href={m.externalLink}>Institutional profile</External>}
        </aside>
        {showInterests && backToTeam}
      </div>
    </>
  )
}
