import { Link, useSearchParams } from 'react-router'
import { schools, filterSchools } from '../../data/schools'
import { visits } from '../../data/schoolVisits'
import { prepareVisit } from '../visit/visitMedia'
import Icon from '../visit/VisitIcon'
import SearchInput from '../common/SearchInput'
import useLanguage from '../../hooks/useLanguage'

const pilots = {
  japan: 'fuji-kindergarten',
  'united-states': 'bing-nursery-school',
}
const approachNames = {
  play: ['游戏本位', 'Play-based'],
  reggio: ['瑞吉欧启发式', 'Reggio-inspired'],
  montessori: ['蒙台梭利', 'Montessori'],
}

function DirectoryEntry({ school, featured, search }) {
  const { pair, text, mode } = useLanguage()
  const visit = visits[school.id]
  const media = visit && prepareVisit(visit)
  const cover = media?.visitMedia[media.gallery[0]]
  const path = '/' + school.country
  const titleId = 'visit-' + school.id
  const japanese = school.country === 'japan'
  const name = japanese
    ? school.name
    : [school.name[0], school.original || school.name[1]]
  const original = japanese || mode === 'zh'
  const facts = [
    [
      '年龄',
      'Ages',
      school.ages?.[1] && [
        school.ages[0],
        school.ages[1].replace(/^(?:Ages |From age )/, ''),
      ],
    ],
    ['机构类型', 'Provider type', visit?.institutionType],
    ['教学方式', 'Approach', school.approachLabel],
  ]
  return (
    <article className="school-card" aria-labelledby={titleId}>
      <figure className="country-cover">
        {cover && (
          <img
            src={cover.url}
            alt={text(...cover.caption)}
            srcSet={cover.srcSet}
            sizes={
              cover.srcSet
                ? '(max-width: 820px) 95vw, (max-width: 1780px) 30vw, 515px'
                : undefined
            }
            decoding="async"
            fetchPriority={featured ? 'high' : 'auto'}
          />
        )}
        {featured && (
          <span className="first-visit">
            {pair('精选参访', 'Featured visit')}
          </span>
        )}
        {cover?.type === 'diagram' && (
          <figcaption>{pair('示意图', 'Illustration')}</figcaption>
        )}
      </figure>
      <div className="country-place">
        <Icon name="pin" />
        {pair(...school.location)}
      </div>
      <div className="visit-name">
        <h2 id={titleId}>
          <Link
            to={path + '/centres/' + school.id}
            state={{ directorySearch: search }}
          >
            {pair(...name)}
          </Link>
        </h2>
        {original && school.original && (
          <span className="school-original" lang={japanese ? 'ja' : 'en'}>
            {school.original}
          </span>
        )}
      </div>
      <p>{pair(...(visit?.lead || school.summary))}</p>
      <dl>
        {facts.map(([zh, en, value]) => (
          <div key={en}>
            <dt>{pair(zh, en)}</dt>
            <dd>{pair(...(value || ['未公布', 'Not published']))}</dd>
          </div>
        ))}
      </dl>
      <div className="country-card-links">
        <span>
          {pair('开始参访', 'Start visit')}
          <Icon name="right" />
        </span>
        <Link
          to={path + '/regions/' + school.region}
            state={{ directorySearch: search }}
          aria-label={text(
            school.location[0] + '地区数据',
            'Regional data for ' + school.location[1],
          )}
        >
          {pair('地区数据', 'Regional data')}
          <Icon name="out" />
        </Link>
      </div>
    </article>
  )
}

export default function SchoolDirectory({ country, search }) {
  const { pair, mode, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const pilot = pilots[country.slug]
  const records = schools
    .filter((s) => s.country === country.slug)
    .sort((a, b) => Number(b.id === pilot) - Number(a.id === pilot))
  const regions = new Map(
    records.map((s) => [
      s.region,
      [s.location[0].split(' · ')[0], s.location[1].split(' · ').at(-1)],
    ]),
  )
  const approaches = new Map(
    records.map((s) => [
      s.approach,
      approachNames[s.approach] || s.approachLabel,
    ]),
  )
  const filters = {
    query: params.get('q') || '',
    region: regions.has(params.get('region')) ? params.get('region') : 'all',
    approach: approaches.has(params.get('approach'))
      ? params.get('approach')
      : 'all',
  }
  const results = filterSchools(records, filters)
  const option = (zh, en) =>
    mode === 'bilingual' ? zh + ' / ' + en : text(zh, en)
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (key === 'reset')
      ['q', 'region', 'approach'].forEach((name) => next.delete(name))
    else if (!value || (key !== 'q' && value === 'all')) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const changed = ['q', 'region', 'approach'].some((key) => params.has(key))
  const menus = [
    [
      'region',
      regions,
      ['地区', 'Region'],
      country.slug === 'japan'
        ? ['全部都道府县', 'All prefectures']
        : ['全部州', 'All states'],
    ],
    [
      'approach',
      approaches,
      ['教学方式', 'Approach'],
      ['全部教学方式', 'All approaches'],
    ],
  ]
  return (
    <section id="directory" aria-label={text('园所目录', 'School directory')}>
      <div className="school-tools" data-mode={mode}>
        <div className="school-query">
          <svg className="i" aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <SearchInput
            type="search"
            aria-label={text('搜索园所', 'Search schools')}
            value={filters.query}
            onValueChange={(value) => update('q', value)}
            placeholder={
              mode === 'bilingual'
                ? '搜索园所 / Search schools'
                : text('搜索园名或地区', 'Search by name or location')
            }
          />
          {filters.query && (
            <button
              onClick={() => update('q', '')}
              aria-label={text('清除搜索', 'Clear search')}
            >
              <Icon name="close" />
            </button>
          )}
        </div>
        {menus.map(([field, choices, label, all]) => (
          <label className="visit-select" key={field}>
            <select
              aria-label={text(...label)}
              value={filters[field]}
              onChange={(event) => update(field, event.target.value)}
            >
              <option value="all">{option(...all)}</option>
              {[...choices].map(([key, name]) => (
                <option key={key} value={key}>
                  {option(...name)}
                </option>
              ))}
            </select>
            {mode === 'bilingual' && (
              <span className="selected-copy" aria-hidden="true">
                {pair(...(choices.get(filters[field]) || all))}
              </span>
            )}
            <svg className="i" aria-hidden="true" viewBox="0 0 24 24">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </label>
        ))}
        {changed && (
          <button
            type="button"
            className="reset-directory"
            onClick={() => update('reset')}
          >
            {pair('重置', 'Reset')}
          </button>
        )}
        <span role="status">
          {pair(
            '显示 ' + results.length + ' / ' + records.length + ' 所',
            results.length + ' of ' + records.length + ' schools',
          )}
        </span>
      </div>
      {results.length ? (
        <div className="country-schools">
          {results.map((school) => (
            <DirectoryEntry
              key={school.id}
              school={school}
              search={search}
              featured={school.id === pilot}
            />
          ))}
        </div>
      ) : (
        <div className="country-empty">
          <h2>{pair('未找到符合条件的园所', 'No matching schools')}</h2>
          <p>
            {pair(
              '请试试园所原名或更改筛选条件。',
              'Try the school’s original name or change a filter.',
            )}
          </p>
          <button type="button" onClick={() => update('reset')}>
            {pair('显示全部园所', 'Show all schools')}
            <Icon name="right" />
          </button>
        </div>
      )}
      <p className="case-scope">
        {pair(
          '本目录精选园所案例，顺序不代表排名。参访页列出各园的资料来源。',
          'This directory features selected schools. Each visit includes sources. The order does not indicate a ranking.',
        )}
      </p>
    </section>
  )
}
