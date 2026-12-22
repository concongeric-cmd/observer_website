import Icon from '../visit/VisitIcon'
import { Link, useSearchParams, useLocation } from 'react-router'
import useLanguage from '../../hooks/useLanguage'

export default function ResearchNavigation({
  active,
  volumes,
  sources,
  japan = false,
}) {
  const base = japan ? '/japan' : '/united-states'
  const regional = japan ? 'regions' : 'states'
  const tools = [
    [
      'overview',
      'home',
      ['全国概况', 'National overview'],
      ['主要指标', 'Key indicators'],
    ],
    [
      regional,
      'map',
      japan ? ['都道府县数据', 'Prefecture data'] : ['州级数据', 'State data'],
      japan
        ? ['比较47个都道府县', 'Compare 47 prefectures']
        : ['比较50个州和华盛顿特区', 'Compare 50 states + DC'],
    ],
    [
      'library',
      'book',
      ['研究目录', 'Research library'],
      [volumes + ' 卷', volumes + ' report volumes'],
    ],
    ['figures', 'chart', ['图表', 'Figures'], ['浏览图表', 'Explore charts']],
    [
      'sources',
      'link',
      ['来源', 'Sources'],
      ['检索 ' + sources + ' 条来源', 'Search ' + sources + ' references'],
    ],
  ]

  const { pair, text } = useLanguage()
  const { state, pathname: path } = useLocation()
  const [, setParams] = useSearchParams()
  const embedded = path.replace(/\/+$/, '') === base + '/overview'
  const selected =
    active ||
    (path.includes('/regions')
      ? regional
      : path.endsWith('/sources')
        ? 'sources'
        : path.endsWith('/figures')
          ? 'figures'
          : 'library')
  return (
    <div
      className="report-tools"
      role="group"
      aria-label={
        japan
          ? text('日本数据与研究', 'Japan data and research')
          : text('美国数据与研究', 'U.S. data and research')
      }
    >
      {tools.map(([key, icon, label, description]) => {
        const params = key === 'overview' ? {} : { view: key }
        const body = (
          <>
            {icon === 'chart' ? (
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3v18h18M8 16v-5m5 5V4m5 12V8" />
              </svg>
            ) : (
              <Icon name={icon} />
            )}
            <span>
              <strong>{pair(...label)}</strong>
              <small>{pair(...description)}</small>
            </span>
          </>
        )
        return embedded ? (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            aria-controls="report-view"
            onClick={() => {
              if (selected !== key) setParams(params, { state })
            }}
          >
            {body}
          </button>
        ) : (
          <Link
            key={key}
            to={base + '/overview' + (key === 'overview' ? '' : '?view=' + key)}
            state={{ directorySearch: state?.directorySearch }}
            aria-current={selected === key ? 'page' : undefined}
          >
            {body}
          </Link>
        )
      })}
    </div>
  )
}

export function ResearchEntry() {
  const { pair } = useLanguage()
  return (
    <section className="research-entry">
      <div>
        <span className="eyebrow">
          {pair('日本 · 研究', 'JAPAN · RESEARCH')}
        </span>
        <h2>
          {pair(
            '了解园所背后的行业与地区',
            'Explore the sector and regions around the schools',
          )}
        </h2>
        <p>
          {pair(
            '阅读制度、教学、运营及47个都道府县的供给数据。',
            'Explore the system, teaching, operations and childcare provision across 47 prefectures.',
          )}
        </p>
      </div>
      <div>
        <Link to="/japan/overview">
          {pair('全国概况', 'National overview')} →
        </Link>
        <Link to="/japan/regions">{pair('浏览地区', 'Explore regions')} →</Link>
      </div>
    </section>
  )
}
