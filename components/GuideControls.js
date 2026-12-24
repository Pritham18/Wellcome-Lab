'use client'
import { useRouter } from 'next/navigation'
import { BookOpen } from 'lucide-react'
import { useView } from './ViewState'

export function ChapterSelect({ options, index }) {
  const router = useRouter()
  return (
    <label className="select-box chapters-select">
      <BookOpen size={18} />
      <select
        id="chapter"
        aria-label="Choose chapter"
        value={index}
        onChange={(e) => router.push(options[Number(e.target.value)].url)}
      >
        {options.map(({ label, url }, i) => (
          <option key={url} value={i}>
            {label}
          </option>
        ))}
      </select>
    </label>
  )
}
export function Checklist({ id, items }) {
  const [values, setValues] = useView(id, [])
  return (
    <div className="checklist">
      {items.map((s, i) => (
        <label key={s}>
          <input
            type="checkbox"
            checked={values.includes(i)}
            onChange={(e) => setValues(e.target.checked ? [...values, i] : values.filter((j) => j !== i))}
          />
          <span>{s}</span>
        </label>
      ))}
    </div>
  )
}
