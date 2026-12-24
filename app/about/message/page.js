import { LetterPortrait } from '@/components/Media'
import { Action, Breadcrumb, NextLink } from '@/components/Site'
import aboutContent from '@/lib/content/about.json'

const { letter } = aboutContent

export const metadata = { title: 'From the principal investigator' }
export default function Message() {
  return (
    <section className="wrap page letter">
      <div className="measure">
        <Breadcrumb parents={[['/about', 'About the project']]} />
        <h1>From the principal investigator</h1>
        <div className="by-director">
          <LetterPortrait />
          <div>
            <h2>Dr. Chien-fei Chen</h2>
            <p>
              Professor and Director, GRIT Lab
              <br />
              Clemson University
            </p>
            <Action href="/our-team/chien-fei-chen">View profile</Action>
          </div>
        </div>
        <article className="reading">
          {letter.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <NextLink href="/our-team" label="Empower Health">
            Meet the research team
          </NextLink>
        </article>
      </div>
    </section>
  )
}
