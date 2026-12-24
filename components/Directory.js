'use client'
import { useRef } from 'react'
import { ListFilter, Search, ChevronDown, ArrowUpRight } from 'lucide-react'
import { Action, Internal, External } from './Site'
import { Avatar } from './Media'
import { match } from '@/lib/match'
import { useView } from './ViewState'

function Paper({ row: p }) {
  return (
    <article className="entry paper">
      <div className="entry-info">
        <div className="meta">{p.source}</div>
        <h3>
          <Internal href={p.url}>{p.title}</Internal>
        </h3>
        <p>{p.authors}</p>
        <div className="row-links">
          {p.doiUrl && <External href={p.doiUrl}>DOI</External>}
          <Action href={p.url}>Cite</Action>
        </div>
        {p.abstract && (
          <details className="abstract">
            <summary>
              <ChevronDown size={16} />
              <span>Read abstract</span>
              <span>Hide abstract</span>
            </summary>
            <p>{p.abstract}</p>
          </details>
        )}
      </div>
      <External className="outline" href={p.href}>
        View PDF
      </External>
    </article>
  )
}
function Person({ row: m }) {
  return (
    <Internal href={m.url} className="person">
      <Avatar name={m.name} photo={m.photo} />
      <div>
        <h3>{m.name}</h3>
        <strong>{m.roleLabel}</strong>
        <p>{m.affiliation}</p>
      </div>
      <ArrowUpRight size={17} />
    </Internal>
  )
}
function Resource({ row: r }) {
  return (
    <article className="entry resource">
      <div className="entry-info">
        <div className="meta">{r.host}</div>
        <h3>
          <Internal href={r.path}>{r.title}</Internal>
        </h3>
        <p>{r.description}</p>
      </div>
      <External href={r.url} className="outline">
        {r.url.startsWith('/') ? 'View PDF' : 'Visit site'}
      </External>
    </article>
  )
}
function Story({ row: n }) {
  return (
    <Internal className="entry story" href={n.url}>
      {n.image ? (
        <div className="story-img">
          <img loading="lazy" src={n.image} alt="" />
        </div>
      ) : (
        <div className="story-img blank">{n.date.slice(-4)}</div>
      )}
      <div className="entry-info">
        <div className="meta">
          {n.date} <i /> {n.label}
        </div>
        <h3>{n.title}</h3>
        <p>{n.preview}</p>
      </div>
      <ArrowUpRight size={22} />
    </Internal>
  )
}

const formats = {
  publications: { label: 'publication', placeholder: 'Search titles or authors', limit: 10, Row: Paper },
  resources: { label: 'resource', placeholder: 'Search topics or sources', limit: 8, Row: Resource },
  news: { label: 'story', placeholder: 'Search news and events', limit: 7, Row: Story },
  team: { label: 'team member', placeholder: 'Search names or roles', limit: 16, Row: Person },
}
export default function Directory({ type, filters, rows }) {
  const { label, placeholder, limit, Row } = formats[type]
  const initial = { q: '', filter: -1, count: limit }
  const [state, update] = useView(type, initial)
  const input = useRef()
  const list = useRef()
  const matches = rows.filter(
    (r) => (state.filter === -1 || r.groups.includes(state.filter)) && match(r.search, state.q),
  )
  const remaining = matches.length - state.count
  const plural = type === 'news' ? 'stories' : label + 's'
  function clear() {
    update(initial)
    input.current.focus()
  }
  function change(patch) {
    update({ ...state, count: limit, ...patch })
  }
  function more() {
    update({ ...state, count: state.count + limit })
    requestAnimationFrame(() => {
      const firstNew = list.current?.children[state.count]
      const target = firstNew?.matches('a') ? firstNew : firstNew?.querySelector('a')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ block: 'nearest' })
    })
  }
  return (
    <section className="wrap directory page">
      <div className="toolbar">
        <label className="field">
          <Search size={20} />
          <input
            ref={input}
            type="search"
            id="local-search"
            aria-label={placeholder}
            placeholder={placeholder}
            autoComplete="off"
            value={state.q}
            onChange={(e) => change({ q: e.target.value })}
          />
        </label>
        <div className="filters" role="group" aria-label={'Filter ' + type}>
          {['All', ...filters].map((v, i) => (
            <button
              className="pill"
              key={v}
              data-filter={i - 1}
              aria-pressed={state.filter === i - 1}
              onClick={() => change({ filter: i - 1 })}
            >
              {v}
            </button>
          ))}
        </div>
        <label className="select-box">
          <ListFilter size={18} />
          <select
            id="category"
            aria-label="Filter by category"
            value={state.filter}
            onChange={(e) => change({ filter: Number(e.target.value) })}
          >
            {['All ' + (type === 'team' ? 'team members' : type), ...filters].map((v, i) => (
              <option value={i - 1} key={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="counts">
        <div id="count" role="status">
          {matches.length} {matches.length === 1 ? label : plural}
        </div>
        {(state.q || state.filter !== -1) && (
          <button data-clear="" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>
      <div id="listing" ref={list} className={'list-' + type}>
        {matches.slice(0, state.count).map((row) => (
          <Row key={row.path || row.url} row={row} />
        ))}
        {!matches.length && (
          <div className="empty">
            <h3>No matches found</h3>
            <p>Try a shorter search or choose a different category.</p>
            <button className="outline" data-clear="" onClick={clear}>
              Show all {type === 'team' ? 'team members' : type}
            </button>
          </div>
        )}
      </div>
      {remaining > 0 && (
        <div id="more">
          <button className="outline" data-more="" onClick={more}>
            Show {Math.min(limit, remaining)} more {plural}
            <ChevronDown size={17} />
          </button>
        </div>
      )}
    </section>
  )
}
