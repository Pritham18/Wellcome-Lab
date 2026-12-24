import { Intro, External } from '@/components/Site'
import data from '@/lib/content/tools.json'
export const metadata = { title: 'Data & tools' }

function Section({ title, rows, start }) {
  return (
    <section className="tools-block">
      <h2>{title}</h2>
      <div>
        {rows.map((t, i) => (
          <article className="tool-row" key={t.title} id={'tool-' + (start + i)}>
            <h3>{t.title}</h3>
            {t.coverage && (
              <div className="coverage">
                <span>{t.coverage}</span>
                <span>{t.period}</span>
              </div>
            )}
            <p>{t.description}</p>
            <div className="inline">
              {t.links.map((l) => (
                <External key={l.url} href={l.url}>
                  {l.label}
                </External>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
export default function DataPage() {
  return (
    <>
      <Intro
        title="Data & tools"
        description="Start with the project’s research platforms or go directly to public datasets and maps."
        parents={[['/resources', 'Resources']]}
      />
      <div className="wrap page">
        <Section title="Project platforms" rows={data.platforms} start={0} />
        <Section title="Public data" rows={data.sources} start={data.platforms.length} />
      </div>
    </>
  )
}
