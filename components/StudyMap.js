import geographyContent from '@/lib/content/geography.json'
import { External } from './Site'

const { states, cities } = geographyContent

const labels = [
  ['KENTUCKY', 253, 50],
  ['GEORGIA', 340, 298],
  ['ALABAMA', 186, 306],
  ['NORTH CAROLINA', 536, 157],
  ['TENNESSEE', 174, 137],
  ['SOUTH', 473, 224],
  ['CAROLINA', 473, 244],
]
export default function StudyMap({ selected }) {
  return (
    <figure className="locator">
      <svg
        role="img"
        aria-label="Map of the southeastern United States showing Knoxville and Chattanooga in Tennessee and Charleston in South Carolina"
        viewBox="0 0 700 378"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="700" height="378" fill="#eff6fa" />
        {states.map(([state, d]) => {
          const included = ['Tennessee', 'South Carolina'].includes(state)
          const fill = !selected || selected === state ? '#8dcec9' : '#c4dce6'
          return (
            <path key={state} d={d} fill={included ? fill : '#dce7eb'} stroke="white" strokeWidth="2" />
          )
        })}
        <g
          fontFamily="Inter,Arial,sans-serif"
          fontWeight="700"
          fontSize="15"
          textAnchor="middle"
          letterSpacing="2"
        >
          {labels.map(([name, x, y], i) => (
            <text key={name} fill={i > 3 ? '#0c3849' : '#546976'} x={x} y={y}>
              {name}
            </text>
          ))}
        </g>
        {cities.map(([name, x, y], i) => (
          <g key={name}>
            <path
              d={`M${x} ${y} l${['17 -24', '-12 35', '22 16'][i]}`}
              stroke="#163952"
              strokeWidth="1.6"
              fill="none"
            />
            <circle cx={x} cy={y} r="8" fill="#d94c00" stroke="white" strokeWidth="3" />
            <text
              x={x + [22, -13, 28][i]}
              y={y + [-18, 55, 24][i]}
              textAnchor={i === 1 ? 'middle' : 'start'}
              fontSize="22"
              fontWeight="700"
              fill="#0c2d48"
              stroke="#fff"
              paintOrder="stroke"
              strokeWidth="3"
            >
              {name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        Study communities.{' '}
        <External
          href="https://github.com/PublicaMundi/MappingAPI/blob/master/data/geojson/us-states.json"
          className="source"
        >
          Map source
        </External>
      </figcaption>
    </figure>
  )
}
