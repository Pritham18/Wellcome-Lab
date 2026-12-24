'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Layers,
  BookOpen,
  UsersRound,
  MapPin,
  Newspaper,
  Library,
  Database,
} from 'lucide-react'
import { Internal } from './Site'
import { rank, normalize } from '@/lib/match'

const links = [
  ['Home', '/'],
  [
    'Research',
    '/research',
    [
      ['Research areas', '/research/thrusts'],
      ['Project objectives', '/research/objectives'],
      ['Study areas', '/research/study-areas'],
      ['About the project', '/about'],
    ],
  ],
  ['Publications', '/research/publications'],
  ['Data & Tools', '/research/data'],
  [
    'Resources',
    '/resources',
    [
      ['Resource library', '/resources'],
      ['Indoor air guide', '/resources/indoor-air-guide'],
    ],
  ],
  ['Our Team', '/our-team'],
  ['News', '/resources/news'],
]
const icons = {
  Page: Layers,
  Publication: FileText,
  'Research area': Layers,
  News: Newspaper,
  'Indoor air guide': BookOpen,
  'Study area': MapPin,
  Team: UsersRound,
  Resource: Library,
  'Data & tools': Database,
}
function activeLink(pathname) {
  const paths = links.filter(([, url]) => pathname === url || pathname.startsWith(url + '/'))
  return paths.at(-1)?.[1] || (pathname.startsWith('/about') ? '/research' : '')
}
function closeOnBackdrop(e) {
  if (e.target !== e.currentTarget) return
  const { top, left, right, bottom } = e.currentTarget.getBoundingClientRect()
  if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom)
    e.currentTarget.close()
}
function ContentLinks({ items, close }) {
  return items.map(([label, path]) => (
    <Internal key={path} href={path} onClick={close}>
      {label}
      <ChevronRight size={16} />
    </Internal>
  ))
}

function SiteSearch({ dialog, close }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState([])
  const [status, setStatus] = useState('loading')
  const results = useMemo(() => rank(index, query), [index, query])
  async function load() {
    if (status === 'ready') return
    setStatus('loading')
    try {
      const r = await fetch('/search-index.json')
      if (!r.ok) throw new Error()
      setIndex(await r.json())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }
  function navigate(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    const input = dialog.current.querySelector('input')
    const items = Array.from(dialog.current.querySelectorAll('#search-list a'))
    if (e.key === 'Enter' && e.target === input && items.length) {
      e.preventDefault()
      items[0].click()
      return
    }
    if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    const i = items.indexOf(e.target)
    const next = e.key === 'ArrowDown' ? items[i + 1] || items[0] : items[i - 1]
    ;(next || input).focus({ preventScroll: true })
    next?.scrollIntoView({ block: 'nearest' })
  }
  const heading =
    status === 'loading'
      ? 'Loading search…'
      : status === 'error'
        ? 'Search unavailable'
        : normalize(query)
          ? results.length + ' result' + (results.length === 1 ? '' : 's')
          : 'Quick links'
  return (
    <dialog
      id="find"
      ref={dialog}
      aria-label="Search Empower Health"
      onKeyDown={navigate}
      onClick={closeOnBackdrop}
      onClose={() => setQuery('')}
    >
      <div className="search-top">
        <Search size={24} />
        <input
          type="search"
          autoComplete="off"
          id="site-search"
          aria-label="Search Empower Health"
          placeholder="Search Empower Health"
          aria-controls="search-list"
          value={query}
          onFocus={load}
          onChange={(e) => {
            setQuery(e.target.value)
            dialog.current.querySelector('#search-list').scrollTop = 0
          }}
        />
        <button className="icon" aria-label="Close search" onClick={close}>
          <X size={22} />
        </button>
      </div>
      <div className="search-heading overline" role="status">
        {heading}
      </div>
      <div id="search-list">
        {status === 'error' && (
          <button onClick={load} className="outline">
            Retry search
          </button>
        )}
        {status === 'ready' && !results.length && (
          <div className="empty">
            <h3>No results for “{query.trim().slice(0, 80)}”</h3>
            <p>Try a name or a topic like “microgrids” or “air quality”.</p>
          </div>
        )}
        {results.map((r) => {
          const Icon = icons[r.kind] || FileText
          return (
            <Internal href={r.url} key={r.url} onClick={close}>
              <span className="disk">
                <Icon size={19} />
              </span>
              <span>
                <strong>{r.name}</strong>
                <small>{r.kind}</small>
              </span>
              <ArrowUpRight size={18} />
            </Internal>
          )
        })}
      </div>
    </dialog>
  )
}

export default function Header() {
  const pathname = usePathname()
  const active = activeLink(pathname)
  const [menu, setMenu] = useState('')
  const nav = useRef(),
    mobile = useRef(),
    find = useRef()
  function close() {
    setMenu('')
    mobile.current?.close()
    find.current?.close()
  }
  function openSearch() {
    setMenu('')
    mobile.current.close()
    find.current.showModal()
    find.current.querySelector('input').focus({ preventScroll: true })
  }
  useEffect(() => {
    function outside(e) {
      if (!nav.current.contains(e.target)) setMenu('')
    }
    function shortcut(e) {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.target.closest('input,select,textarea,[contenteditable]') &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        openSearch()
      }
      if (e.key === 'Escape') {
        nav.current.querySelector('[aria-expanded=true]')?.focus()
        setMenu('')
      }
    }
    const wide = window.matchMedia('(min-width:991px)')
    function resize() {
      if (wide.matches) mobile.current.close()
      setMenu('')
    }
    wide.addEventListener('change', resize)
    document.addEventListener('keydown', shortcut)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      wide.removeEventListener('change', resize)
      document.removeEventListener('keydown', shortcut)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])
  useEffect(() => {
    close()
  }, [pathname])
  return (
    <>
      <header id="mast">
        <div className="wrap identities">
          <Internal className="brand" href="/" aria-label="Clemson University, Empower Health home">
            <img src="/images/identity/paw.webp" width="58" height="58" alt="" />
            <span>
              <b>Clemson University</b>
              <small>Department of Sociology, Anthropology &amp; Criminal Justice</small>
            </span>
          </Internal>
          <Internal className="initiative" href="/about" aria-label="About Empower Health">
            <span>Empower Health</span>
            <img src="/images/identity/mark.webp" width="56" height="56" alt="" />
          </Internal>
        </div>
        <div className="nav-band">
          <div className="wrap mast-inner">
            <nav aria-label="Main navigation" ref={nav}>
              {links.map(([name, path, items]) => {
                const id = path.slice(1),
                  current = active === path
                return (
                  <div
                    key={name}
                    className={'navitem' + (current ? ' current' : '')}
                    onFocus={() => {
                      if (menu && menu !== id) setMenu('')
                    }}
                  >
                    {items ? (
                      <>
                        <button
                          className="navlink"
                          data-menu={id}
                          aria-expanded={menu === id}
                          aria-controls={'nav-' + id}
                          onClick={() => setMenu(menu === id ? '' : id)}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowDown') {
                              e.preventDefault()
                              const list = e.currentTarget.nextElementSibling
                              setMenu(id)
                              requestAnimationFrame(() => list.querySelector('a')?.focus())
                            }
                          }}
                        >
                          {name}
                          <ChevronDown size={16} />
                        </button>
                        <div className="drop" id={'nav-' + id} hidden={menu !== id}>
                          <ContentLinks items={items} close={close} />
                        </div>
                      </>
                    ) : (
                      <Internal
                        className="navlink"
                        href={path}
                        onClick={close}
                        aria-current={current ? 'page' : undefined}
                      >
                        {name}
                      </Internal>
                    )}
                  </div>
                )
              })}
            </nav>
            <div className="mobile-bar">
              <button
                data-hamburger=""
                aria-label="Open menu"
                aria-controls="navigation"
                aria-haspopup="dialog"
                onClick={() => {
                  mobile.current.showModal()
                  mobile.current.scrollTop = 0
                }}
              >
                <Menu size={21} /> Menu
              </button>
              <Internal href="/research/thrusts">Research</Internal>
              <Internal href="/research/publications">Publications</Internal>
            </div>
            <button
              type="button"
              className="top-search"
              aria-label="Search website"
              title="Search website  /"
              aria-keyshortcuts="/"
              aria-haspopup="dialog"
              data-search=""
              onClick={openSearch}
            >
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>
      </header>
      <dialog id="navigation" aria-label="Main menu" ref={mobile} onClick={closeOnBackdrop}>
        <div className="mobile-top">
          <Internal href="/" className="signature" onClick={close}>
            <img src="/images/identity/mark.webp" width="44" height="44" alt="" />
            Empower Health
          </Internal>
          <button className="icon" aria-label="Close menu" onClick={close}>
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(([name, path, items]) =>
            items ? (
              <details key={name}>
                <summary>
                  {name}
                  <ChevronDown size={19} />
                </summary>
                <ContentLinks items={items} close={close} />
              </details>
            ) : (
              <Internal href={path} key={name} onClick={close}>
                {name}
                <ArrowRight size={19} />
              </Internal>
            ),
          )}
        </nav>
        <button className="mobile-search" data-search="" onClick={openSearch}>
          <Search size={19} /> Search Empower Health
        </button>
      </dialog>
      <SiteSearch dialog={find} close={close} />
    </>
  )
}
