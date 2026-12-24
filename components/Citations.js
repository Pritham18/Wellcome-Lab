'use client'
import { Download } from 'lucide-react'

function downloadRecord(p, ext) {
  const type = p.kind
  const journal = type === 'Research paper',
    event = type === 'Conference paper'
  const names = p.authors
    .split(', ')
    .map((name) => name.split(' '))
    .map((words) => [words.at(-1), words.slice(0, -1).join(' ')].join(', '))
  const url = p.doiUrl || new URL(p.href, window.location.origin).href,
    code = names[0].split(',')[0] + p.year + '_' + p.id
  const [start, end] = (p.pagination || '').split('-')
  const org = 'Three3, Inc.'
  let content
  if (ext === 'bib') {
    const tex = (t) => String(t).replace(/[&_%#]/g, (c) => '\\' + c)
    const fields = {
      title: '{' + p.title + '}',
      author: names.join(' and '),
      year: p.year,
      ...(journal
        ? {
            journal: p.journal,
            volume: p.volume,
            number: p.issue,
            pages: p.pagination?.replace('-', '--'),
            doi: p.doi,
          }
        : event
          ? { booktitle: p.journal }
          : { institution: org }),
      url,
    }
    content =
      '@' +
      (journal ? 'article' : event ? 'inproceedings' : 'techreport') +
      '{' +
      code +
      ',\n' +
      Object.entries(fields)
        .filter(([, v]) => v)
        .map(([k, v]) => '  ' + k + ' = {' + (k === 'url' ? v : tex(v)) + '}')
        .join(',\n') +
      '\n}\n'
  } else {
    const fields = [
      ['TY', journal ? 'JOUR' : event ? 'CPAPER' : 'RPRT'],
      ['TI', p.title],
      ...names.map((n) => ['AU', n]),
      ['PY', p.year],
      journal ? ['JO', p.journal] : event ? ['T2', p.journal] : ['PB', org],
      ['VL', p.volume],
      ['IS', p.issue],
      ['SP', start],
      ['EP', end],
      ['DO', p.doi],
      ['UR', url],
    ]
    content =
      fields
        .filter(([, v]) => v)
        .map(([k, v]) => k + '  - ' + v)
        .join('\r\n') + '\r\nER  - \r\n'
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([content], {
      type:
        ext === 'bib'
          ? 'application/x-bibtex;charset=utf-8'
          : 'application/x-research-info-systems;charset=utf-8',
    }),
  )
  a.download = code + '.' + ext
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}

export default function Citations({ paper }) {
  return (
    <div className="cite">
      <span>Cite this {paper.kind === 'Report' ? 'report' : 'paper'}</span>
      {['bib', 'ris'].map((ext) => (
        <button key={ext} data-export={ext} onClick={() => downloadRecord(paper, ext)}>
          <Download size={16} />
          {ext === 'bib' ? 'BibTeX' : 'RIS'}
        </button>
      ))}
    </div>
  )
}
