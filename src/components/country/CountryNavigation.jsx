import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { sections } from '../../data/content'
import useLanguage from '../../hooks/useLanguage'
import Icon from '../visit/VisitIcon'
import '../../styles/country-visits.css'

const shortTitles = {
  operations: 'Operations',
  curriculum: 'Curriculum',
  companies: 'Companies',
  technology: 'Technology',
}
const topics = sections.filter(([id]) => id !== 'centres')

export default function CountryNavigation({
  country,
  search,
  active = 'centres',
}) {
  const { pair, text } = useLanguage()
  const japan = country.slug === 'japan'
  const base = '/' + country.slug
  const other = japan ? '/united-states' : '/japan'
  const { pathname, search: query } = useLocation()
  const requested = new URLSearchParams(query).get('view')
  const regionalView = japan ? 'states' : 'regions'
  const tool =
    pathname.includes('/regions') || ['states', 'regions'].includes(requested)
      ? regionalView
      : pathname.endsWith('/research/figures')
        ? 'figures'
        : pathname.endsWith('/research/sources')
          ? 'sources'
          : pathname.endsWith('/research')
            ? 'library'
            : ['figures', 'sources', 'library'].includes(requested)
              ? requested
              : null
  const switchPath =
    active === 'centres'
      ? ''
      : '/' + active + (active === 'overview' && tool ? '?view=' + tool : '')
  const inTopics = topics.some(([id]) => id === active)
  const [expanded, setExpanded] = useState(inTopics)
  const toggle = useRef(null)
  const directoryState = { directorySearch: search }

  return (
    <div
      className="country-navigation"
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape') {
          setExpanded(false)
          toggle.current.focus()
        }
      }}
    >
      <div className="country-route-bar">
        <nav
          className="country-choices"
          aria-label={text('参访与数据', 'Visits and data')}
        >
          <Link
            to={base + search}
            aria-current={active === 'centres' ? 'page' : undefined}
          >
            <Icon name="book" />
            {pair('园所参访', 'School Visits')}
          </Link>
          <Link
            to={base + '/overview'}
            state={directoryState}
            aria-current={active === 'overview' ? 'page' : undefined}
          >
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3v18h18M8 16v-5m5 5V4m5 12V8" />
            </svg>
            {pair('全国与地区数据', 'National & regional data')}
          </Link>
        </nav>
        <nav
          id="country-topics"
          className="country-topics"
          data-expanded={expanded}
          aria-label={text('国家栏目', 'Country topics')}
        >
          {topics.map(([id, zh, en]) => (
            <Link
              key={id}
              to={base + '/' + id}
              state={directoryState}
              aria-current={active === id ? 'page' : undefined}
            >
              {pair(zh, shortTitles[id] || en)}
            </Link>
          ))}
        </nav>
        <div className="country-secondary">
          <button
            type="button"
            ref={toggle}
            aria-expanded={expanded}
            aria-controls="country-topics"
            className={inTopics ? 'current-topic' : undefined}
            onClick={() => setExpanded(!expanded)}
          >
            {pair('更多专题', 'More topics')}
            <Icon name="down" />
          </button>
          <Link to={other + switchPath}>
            {japan
              ? pair('切换到美国', 'Switch to U.S.')
              : pair('切换到日本', 'Switch to Japan')}
            <Icon name="right" />
          </Link>
        </div>
      </div>
    </div>
  )
}
