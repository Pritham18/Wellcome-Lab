'use client'
import { useState } from 'react'
import { External, Fold } from './Site'

const EVENT = {
  title:
    'Exploring Community Impacts, Energy Transitions, and Conceptual Frontiers for Industrial Decarbonization and Net-Zero Societies',
  series: 'Greater Resilience, Innovation & Transformation (GRIT) Lab Seminar',
  date: 'April 6, 2026',
  time: '1:00 PM (ET)',
  isoStart: '20260406T170000Z', // 1 PM ET = 5 PM UTC
  isoEnd: '20260406T180000Z',
  format: 'Zoom (Virtual)',
  zoomUrl: 'https://clemson.zoom.us/j/92399744548',
  flyerPdf: '/publications/grit-seminar-benjamin-sovacool-apr-2026.pdf',
  contact: {
    name: 'Prof. Chien-fei Chen',
    email: 'chienfc@clemson.edu',
    role: 'Department of Sociology, Anthropology & Criminal Justice; Director of GRIT Lab',
  },
}

function generateICS() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GRIT Lab//Seminar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART:${EVENT.isoStart}`,
    `DTEND:${EVENT.isoEnd}`,
    `SUMMARY:${EVENT.title}`,
    `DESCRIPTION:GRIT Lab Seminar featuring ${EVENT.speaker.name}. Join via Zoom: ${EVENT.zoomUrl}`,
    `LOCATION:${EVENT.zoomUrl}`,
    `URL:${EVENT.zoomUrl}`,
    `ORGANIZER;CN=${EVENT.contact.name}:mailto:${EVENT.contact.email}`,
    'STATUS:CONFIRMED',
    `UID:grit-sovacool-apr2026@clemson.edu`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'grit-lab-sovacool-seminar.ics'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function SeminarDetails() {
  const [note, setNote] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(EVENT.zoomUrl)
      setNote('Link copied')
    } catch {
      setNote(EVENT.zoomUrl)
    }
  }
  return (
    <Fold title="Seminar details">
      <p>
        {EVENT.series} · {EVENT.date} · {EVENT.time} · {EVENT.format}
      </p>
      <p>
        {EVENT.contact.name} · <a href={'mailto:' + EVENT.contact.email}>{EVENT.contact.email}</a>
      </p>
      <div className="inline">
        <External href={EVENT.zoomUrl}>Meeting link</External>
        <button className="outline" onClick={copy}>
          Copy link
        </button>
        <button className="outline" onClick={generateICS}>
          Download calendar file
        </button>
      </div>
      <div role="status">{note}</div>
    </Fold>
  )
}
