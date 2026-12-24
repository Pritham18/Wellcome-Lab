import { Fragment } from 'react'
import { Breadcrumb, Internal, External, NextLink, List, Prose } from './Site'
import { chapters } from '@/lib/catalog'
import { ChapterSelect, Checklist } from './GuideControls'

function links(text) {
  return text.split(/(https:\/\/[^\s<>]*[a-zA-Z0-9/])/g).map((s, i) =>
    i % 2 ? (
      <a key={i} href={s} target="_blank" rel="noopener noreferrer">
        {s}
      </a>
    ) : (
      s
    ),
  )
}
function Block({ block: b, id }) {
  if (b.p) return <p>{links(b.p)}</p>
  if (b.h) return <h3>{b.h}</h3>
  if (b.sub) return <h4>{b.sub}</h4>
  if (b.ol)
    return (
      <ol>
        {b.ol.map((s, i) => (
          <li key={i}>{links(s)}</li>
        ))}
      </ol>
    )
  if (b.list) return <List items={b.list} />
  if (b.checks) return <Checklist id={id} items={b.checks} />
  if (b.box)
    return (
      <section className="callout">
        <h4>{b.box.title}</h4>
        {b.box.items.map((a, i) => (
          <p key={i}>
            {typeof a === 'string' ? (
              links(a)
            ) : (
              <>
                <b>{a.label}.</b> {links(a.text)}
              </>
            )}
          </p>
        ))}
      </section>
    )
  if (b.links)
    return (
      <section className="sources">
        <h3>{b.links.title}</h3>
        {b.links.items.map((x, i) => (
          <Fragment key={i}>
            <External className="related" href={x.url}>
              {x.title}
            </External>
            {x.description && <Prose text={x.description} />}
          </Fragment>
        ))}
      </section>
    )
  return null
}

export default function IndoorAirGuide({ index = 0 }) {
  const chapter = chapters[index],
    next = chapters[index + 1]
  return (
    <div className="wrap page guide-page">
      <Breadcrumb parents={[['/resources', 'Resources']]} />
      <div className="book-grid">
        <aside className="chapters">
          <div className="overline">Indoor air guide</div>
          <nav aria-label="Chapters">
            {chapters.map((c, j) => (
              <Internal key={c.id} href={c.url} aria-current={j === index ? 'page' : undefined}>
                {c.label}
              </Internal>
            ))}
          </nav>
          <External href="/images/iaq-flyer-final.png">Open project flyer</External>
        </aside>
        <article className="reading booklet" key={chapter.id}>
          <div className="overline">
            {index ? 'Chapter ' + index + ' of ' + (chapters.length - 1) : 'Indoor air guide'}
          </div>
          <h1>{chapter.title}</h1>
          <ChapterSelect options={chapters.map(({ label, url }) => ({ label, url }))} index={index} />
          {chapter.blocks.map((b, i) => (
            <Block key={i} id={chapter.id + '-' + i} block={b} />
          ))}
          <NextLink
            href={next?.url || '/resources'}
            label={next ? 'Next chapter' : 'More from Empower Health'}
          >
            {next?.title || 'Explore other resources'}
          </NextLink>
        </article>
      </div>
    </div>
  )
}
