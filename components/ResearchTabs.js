'use client'
import { useView } from './ViewState'
const labels = ['Research areas', 'Study areas', 'Publications', 'Data & tools']

export default function ResearchTabs({ children }) {
  const [active, setActive] = useView('home', 0)
  function onKeyDown(e) {
    const targets = {
      Home: 0,
      End: labels.length - 1,
      ArrowRight: (active + 1) % labels.length,
      ArrowLeft: (active + labels.length - 1) % labels.length,
    }
    if (!Object.hasOwn(targets, e.key)) return
    e.preventDefault()
    const i = targets[e.key]
    setActive(i)
    e.currentTarget.children[i].focus({ preventScroll: true })
  }
  return (
    <div className="explore-band">
      <section className="wrap home-section study-index" aria-label="Research">
        <div className="study-tabs" role="tablist" aria-label="Explore the research" onKeyDown={onKeyDown}>
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              id={'study-tab-' + i}
              data-study={i}
              aria-controls="project-panel"
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div id="project-panel" role="tabpanel" tabIndex={0} aria-labelledby={'study-tab-' + active}>
          {children[active]}
        </div>
      </section>
    </div>
  )
}
