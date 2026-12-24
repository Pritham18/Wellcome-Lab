import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronRight, Plus } from 'lucide-react'
import { Fragment } from 'react'

export function Internal({ href, children, ...props }) {
  return (
    <Link prefetch={false} href={href} {...props}>
      {children}
    </Link>
  )
}
export function Action({ href, className = 'textlink', children }) {
  return (
    <Internal href={href} className={className}>
      {children}
      <ArrowRight size={19} />
    </Internal>
  )
}
export function External({ href, className = 'textlink', children, ...props }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <ArrowUpRight size={17} />
    </a>
  )
}
export function Breadcrumb({ parents = [] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Internal href="/">Home</Internal>
      {parents.map(([url, label]) => (
        <Fragment key={url}>
          <ChevronRight size={14} />
          <Internal href={url}>{label}</Internal>
        </Fragment>
      ))}
    </nav>
  )
}
export function Intro({ title, description, parents, children }) {
  return (
    <section className="intro">
      <div className="wrap">
        <Breadcrumb parents={parents} />
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children && <div className="intro-links">{children}</div>}
      </div>
    </section>
  )
}
export function Jump({ href, icon: Icon, children }) {
  return (
    <Internal href={href} className="jump">
      <Icon size={22} />
      {children}
      <ArrowRight size={19} />
    </Internal>
  )
}
export function NextLink({ href, label = 'Next', children }) {
  return (
    <Internal href={href} className="next">
      <span>
        <small>{label}</small>
        {children}
      </span>
      <ArrowRight size={25} />
    </Internal>
  )
}
export function Fold({ title, open = false, children, id }) {
  return (
    <details className="fold" id={id} open={open}>
      <summary>
        {title}
        <Plus size={20} />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
export function List({ items }) {
  return (
    <ul>
      {items.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  )
}
export function Prose({ text }) {
  return text?.split(/\n\n/).map((s, i) => <p key={i}>{s}</p>)
}
export function DirectorPhoto() {
  return (
    <img className="director" src="/images/news/dr-chen-birmingham-2026.jpeg" alt="Dr. Chien-fei Chen" />
  )
}
export function Related({ href, children }) {
  return (
    <Internal className="related" href={href}>
      {children}
      <ArrowUpRight size={19} />
    </Internal>
  )
}
