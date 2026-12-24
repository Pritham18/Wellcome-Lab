import { Intro } from '@/components/Site'
import Directory from '@/components/Directory'
import { categories } from '@/lib/teamData'
import { team, personUrl } from '@/lib/catalog'

export const metadata = { title: 'Our team' }
export default function OurTeam() {
  const rows = team.map((m) => ({
    url: personUrl(m),
    name: m.name,
    affiliation: m.affiliation,
    photo: m.photo,
    roleLabel: m.roleLabel,
    search: [m.name, m.affiliation, m.roleLabel, ...m.titles, m.education, ...(m.researchInterests || [])]
      .filter(Boolean)
      .join(' '),
    groups: [categories.findIndex((g) => g.id === m.category)],
  }))
  return (
    <>
      <Intro
        title="Our team"
        description="Meet the researchers and project staff working across public health, engineering, policy and social science."
      />
      <Directory type="team" filters={categories.map((g) => g.label)} rows={rows} />
    </>
  )
}
