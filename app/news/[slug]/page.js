import { Breadcrumb, NextLink } from '@/components/Site'
import { notFound } from 'next/navigation'

const articles = {
  'community-microgrid-launch': {
    title: 'Community Microgrid Project Launches in Study Area 1',
    date: 'January 15, 2026',
    author: 'Dr. Chen',
    category: 'Project Update',
    content: (
      <>
        <p>
          We are thrilled to announce the official launch of our first community microgrid demonstration
          project in Study Area 1. This milestone represents years of collaborative planning with community
          members, local government, and utility partners.
        </p>

        <h2>Project Overview</h2>
        <p>
          The microgrid will provide clean, reliable electricity to 150 households in a neighborhood that
          has historically experienced high energy burden and frequent power outages. The system includes
          solar photovoltaic arrays, battery storage, and smart grid technology to optimize energy
          distribution.
        </p>

        <h2>Community Benefits</h2>
        <p>
          Participating households can expect reduced energy costs, improved power reliability, and lower
          carbon emissions. The project will also create local jobs for installation and ongoing
          maintenance.
        </p>

        <h2>Research Component</h2>
        <p>
          Our team will monitor health outcomes, energy usage patterns, and community satisfaction over the
          next three years. This research will inform future microgrid deployments and policy
          recommendations.
        </p>

        <p>
          We extend our gratitude to all community members who contributed to the planning process and our
          funding partners who made this project possible.
        </p>
      </>
    ),
  },
  'new-research-publication': {
    title: 'New Research Published on Health Benefits of Home Electrification',
    date: 'December 20, 2025',
    author: 'Empower Health Research Team',
    category: 'Research',
    content: (
      <>
        <p>
          We are pleased to share our latest peer-reviewed research demonstrating significant respiratory
          health improvements following home electrification upgrades.
        </p>

        <h2>Study Design</h2>
        <p>
          The longitudinal study followed 300 households over 18 months, comparing health outcomes before
          and after replacing gas appliances with electric alternatives and implementing improved
          ventilation systems.
        </p>

        <h2>Key Findings</h2>
        <p>
          Participants reported 35% reduction in respiratory symptoms, 28% decrease in asthma-related
          emergency room visits, and improved indoor air quality measurements across all monitored
          pollutants.
        </p>

        <h2>Policy Implications</h2>
        <p>
          These findings support expanded funding for home electrification programs as a public health
          intervention, particularly in communities with high rates of respiratory disease.
        </p>

        <p>
          The full publication is available in the Journal of Environmental Health and can be accessed
          through our Resources page.
        </p>
      </>
    ),
  },
  'partnership-announcement': {
    title: 'Empower Health Announces Partnership with Local Utility',
    date: 'November 8, 2025',
    author: 'Communications Team',
    category: 'Partnership',
    content: (
      <>
        <p>
          Empower Health is proud to announce a strategic partnership with Regional Energy Services to
          expand weatherization and electrification programs across our study areas.
        </p>

        <h2>Partnership Scope</h2>
        <p>
          This collaboration will enable us to reach an additional 500 low-income households with
          comprehensive home energy upgrades over the next two years.
        </p>

        <h2>Program Components</h2>
        <p>
          Eligible households will receive energy audits, insulation improvements, efficient electric
          heating and cooling systems, and appliance upgrades at no cost. Technical assistance and energy
          education will be provided throughout the process.
        </p>

        <h2>Community Engagement</h2>
        <p>
          We will work closely with community organizations to ensure equitable access and culturally
          appropriate outreach. Information sessions will be held in multiple languages.
        </p>

        <p>
          For more information about program eligibility and how to apply, please contact our community
          engagement team.
        </p>
      </>
    ),
  },
  'community-workshop-series': {
    title: 'Community Workshop Series on Clean Energy Transitions',
    date: 'October 30, 2025',
    author: 'Community Engagement Team',
    category: 'Event',
    content: (
      <>
        <p>
          Join us for an interactive workshop series designed to empower residents with knowledge about
          clean energy options, benefits, and available assistance programs.
        </p>

        <h2>Workshop Topics</h2>
        <p>
          The four-part series will cover: understanding your energy bill and reducing costs; home
          electrification basics; accessing weatherization assistance; and preparing for extreme weather
          events with clean energy solutions.
        </p>

        <h2>Format & Accessibility</h2>
        <p>
          Workshops will be held both in-person and virtually to maximize accessibility. Translation
          services, childcare, and light refreshments will be provided for in-person sessions.
        </p>

        <h2>Registration</h2>
        <p>
          All workshops are free and open to community members. Space is limited for in-person sessions, so
          early registration is encouraged.
        </p>

        <p>Register through our website or contact our office for assistance with registration.</p>
      </>
    ),
  },
  'funding-award-announcement': {
    title: 'Empower Health Receives Additional Funding for Expansion',
    date: 'October 5, 2025',
    author: 'Dr. Chen',
    category: 'Funding',
    content: (
      <>
        <p>
          We are honored to receive additional funding that will enable significant expansion of our
          research activities and community engagement efforts.
        </p>

        <h2>Grant Details</h2>
        <p>
          The new grant will support expansion into three additional regions, allowing us to test our
          community-centered approach in diverse geographic and demographic contexts.
        </p>

        <h2>Research Expansion</h2>
        <p>
          Funding will support new research on long-term health outcomes, economic impacts of clean energy
          adoption, and barriers to equitable implementation in different community contexts.
        </p>

        <h2>Community Investment</h2>
        <p>
          A significant portion of the grant is dedicated to community capacity building, ensuring that
          local organizations have resources and training to continue this work independently.
        </p>

        <p>
          We look forward to building new partnerships and learning from communities as we expand our
          efforts toward energy justice and health equity.
        </p>
      </>
    ),
  },
}

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }))
}
export const dynamicParams = false
export function generateMetadata({ params }) {
  return { title: articles[params.slug]?.title }
}
export default function ArchiveArticle({ params }) {
  const article = articles[params.slug]
  if (!article) notFound()
  return (
    <article className="wrap page article-page">
      <div className="measure">
        <Breadcrumb parents={[['/resources/news', 'News']]} />
        <div className="meta">
          {article.date} <i /> {article.category}
        </div>
        <h1>{article.title}</h1>
        <p className="byline">{article.author}</p>
        <div className="reading article-body">
          {article.content}
          <NextLink href="/resources/news" label="Explore">
            All news
          </NextLink>
        </div>
      </div>
    </article>
  )
}
