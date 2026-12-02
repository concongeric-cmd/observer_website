import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { articles } from '../data/content'
import { countries } from '../data/countries'
import { filterSchools, schools } from '../data/schools'
import useLanguage from '../hooks/useLanguage'
import SearchInput from '../components/common/SearchInput'

const base = import.meta.env.BASE_URL
const countryImages = {
  'united-states': `${base}images/observer-us-studio.jpg`,
  japan: `${base}images/observer-japan-courtyard.jpg`,
}

const illustrativeCaption = [
  '教育环境示意 · 非真实园所',
  'Illustrative learning environment · not an actual school',
]

const profileSections = [
  [
    '基本信息与服务范围',
    'School essentials & scope',
    '地点、原始名称、机构类型、年龄段与服务时间。',
    'Location, original name, provider type, age range and hours.',
  ],
  [
    '教育方针与日常实践',
    'Policy & daily practice',
    '园所公开理念、教学策略与已公布的日常实践。',
    'Published principles, classroom strategies and documented practice.',
  ],
  [
    '经营与家庭服务',
    'Operations & family services',
    '收费、人员说明、服务安排与家庭沟通。',
    'Published fees, staffing details, services and family touchpoints.',
  ],
  [
    '原始来源与证据边界',
    'Sources & evidence limits',
    '保留原始出处、核验日期与未公开的资料缺口。',
    'Original sources, checked dates and information gaps.',
  ],
]

function getLatestCheckedDate() {
  return schools
    .map((school) => school.checked)
    .filter(Boolean)
    .sort()
    .at(-1)
}

export default function HomePage() {
  const { pair: sourcePair, text, english, mode, setMode } = useLanguage()
  const pair = (zh, en) => {
    if (mode === 'bilingual') return sourcePair(zh, en)
    return <span lang={english ? 'en' : 'zh-CN'}>{english ? en : zh}</span>
  }
  const [query, setQuery] = useState('')
  const [countryFilter, setCountryFilter] = useState('all')
  const [approachFilter, setApproachFilter] = useState('all')

  const approaches = useMemo(
    () => [...new Map(schools.map((school) => [school.approach, school.approachLabel])).entries()]
      .sort(([left], [right]) => ['play', 'montessori', 'reggio'].indexOf(left) - ['play', 'montessori', 'reggio'].indexOf(right)),
    [],
  )

  const filteredSchools = useMemo(
    () => filterSchools(
      schools.filter((school) => countryFilter === 'all' || school.country === countryFilter),
      { query, approach: approachFilter },
    ),
    [query, countryFilter, approachFilter],
  )

  const sourceCount = schools.reduce(
    (count, school) => count + (school.sources?.length || 0),
    0,
  )
  const latestArticles = articles.slice(0, 3)
  const latestChecked = getLatestCheckedDate()
  const schoolCountByCountry = Object.fromEntries(
    countries.map((country) => [
      country.slug,
      schools.filter((school) => school.country === country.slug).length,
    ]),
  )

  const filterButtons = [
    { id: 'all', label: [`全部样本 (${schools.length})`, `All Profiles (${schools.length})`] },
    { id: 'japan', label: [`日本 (${schoolCountByCountry.japan})`, `Japan (${schoolCountByCountry.japan})`] },
    { id: 'united-states', label: [`美国 (${schoolCountByCountry['united-states']})`, `United States (${schoolCountByCountry['united-states']})`] },
    ...approaches.map(([id, label]) => ({ id: `approach:${id}`, label })),
  ]

  const resetFilters = () => {
    setQuery('')
    setCountryFilter('all')
    setApproachFilter('all')
  }

  return (
    <div className="home-page">
      <section className="home-opening" aria-labelledby="home-title">
        <div className="home-opening-grid">
          <div className="home-opening-copy">
            <span className="eyebrow">
              US–JAPAN EARLY CHILDHOOD EDUCATION OBSERVER
            </span>
            <h1 id="home-title">
              {pair(
                '了解美日幼教的制度与日常，\n启发自己的办园实践。',
                'Wider perspectives. Better-informed practice.',
              )}
            </h1>
            <p className="home-opening-intro">
              {pair(
                '为幼儿园举办者、园长与教育管理者，整理美国和日本的园所档案、国家与地方政策、课程实施及经营实践。区分园所自述与官方资料，保留原始出处。',
                'Helping early childhood leaders learn from schools in the US and Japan, with practical insights into teaching, daily routines, and school management.',
              )}
            </p>
            <div className="home-opening-actions">
              <a className="home-button home-button-primary" href="#school-directory">
                {pair('浏览样本园所', 'Explore sample schools')}
                <span aria-hidden="true">→</span>
              </a>
              <a className="home-text-link" href="#country-portals">
                {pair('按国家进入栏目', 'Browse country portals')}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="home-reading-mode">
              <span>{pair('双语阅读', 'Bilingual reading')}</span>
              <div className="home-language-switch" role="group" aria-label="Select reading language mode">
                {[
                  ['en', 'English'],
                  ['zh', '中文'],
                  ['bilingual', '双语对照'],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={mode === value ? 'active' : ''}
                    aria-pressed={mode === value}
                    onClick={() => setMode(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <figure className="home-opening-media">
            <img
              src={`${base}images/observer-hero.jpg`}
              alt="Illustrative wooden early childhood learning space beside a garden courtyard"
            />
            <figcaption>
              <span className="home-media-label">01 / LEARNING ENVIRONMENT</span>
              <span>{pair(...illustrativeCaption)}</span>
            </figcaption>
          </figure>
        </div>
        <div className="home-stat-strip" aria-label="Observer at a glance">
          <div className="home-stat">
            <span>{pair('园所档案', 'School profiles')}</span>
            <strong>{String(schools.length).padStart(2, '0')}</strong>
            <small>{pair('分布于美国与日本', 'Across the United States and Japan')}</small>
          </div>
          <div className="home-stat">
            <span>{pair('国家栏目', 'Country portals')}</span>
            <strong>{String(countries.length).padStart(2, '0')}</strong>
            <small>{pair('独立的国家与地方背景', 'National and local context')}</small>
          </div>
          <div className="home-stat">
            <span>{pair('园所原始来源', 'School source links')}</span>
            <strong>{String(sourceCount).padStart(2, '0')}</strong>
            <small>{pair('按档案记录', 'Listed in school profiles')}</small>
          </div>
          <div className="home-stat">
            <span>{pair('档案核验日期', 'Latest profile check')}</span>
            <strong className="home-stat-date">{latestChecked || '—'}</strong>
            <small>{pair('园所档案的最新核验记录', 'Most recent date listed in a school profile')}</small>
          </div>
        </div>
      </section>

      <section className="home-country-section" id="country-portals" aria-labelledby="country-title">
        <div className="home-wide-wrap">
          <div className="home-section-intro">
            <span className="eyebrow">START WITH A COUNTRY</span>
            <h2 id="country-title">
              {pair(
                '两国制度视角，独立目录与政策证据',
                'Two national systems, structured for direct comparison.',
              )}
            </h2>
            <p>
              {pair(
                '每个国家栏目区分园所实践与国家或地方制度，便于从个案进入，再查看相应的制度背景。',
                'Each portal separates individual school practices from national or local frameworks, so you can move from a specific example to its wider context.',
              )}
            </p>
          </div>
          <div className="home-country-grid">
            {countries.map((country) => {
              const count = schools.filter((school) => school.country === country.slug).length
              const topicLinks = [
                ['centres', ['园所目录', 'School directory']],
                ['sector', ['行业与政策', 'Sector & policy']],
                ['curriculum', ['理念与课程', 'Curriculum']],
                ['operations', ['经营与管理', 'Operations']],
                ['types', ['机构类型', 'Provider types']],
              ]
              return (
                <article className="home-country-card" key={country.slug}>
                  <Link className="home-country-photo" to={'/' + country.slug}>
                    <img src={countryImages[country.slug]} alt="" loading="lazy" />
                    <span className="home-country-photo-caption">{pair(...illustrativeCaption)}</span>
                  </Link>
                  <div className="home-country-body">
                    <div className="home-country-kicker">
                      <span>{country.code}</span>
                      <span>{pair(`${count} 所样本园所`, `${count} sample schools`)}</span>
                    </div>
                    <h3>{pair(...country.title)}</h3>
                    <p className="home-country-description">{pair(...country.description)}</p>
                    <nav className="home-country-topics" aria-label={`${country.name[1]} topics`}>
                      {topicLinks.map(([section, label]) => (
                        <Link
                          key={section}
                          to={section === 'centres' ? `/${country.slug}` : `/${country.slug}/${section}`}
                        >
                          {pair(...label)}
                        </Link>
                      ))}
                    </nav>
                    <Link className="home-country-cta" to={'/' + country.slug}>
                      {pair(`进入${country.name[0]}栏目`, `Explore ${country.name[1]} portal`)}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-directory" id="school-directory" aria-labelledby="directory-title">
        <div className="home-wide-wrap">
          <div className="home-directory-heading">
            <div>
              <span className="eyebrow">SCHOOL DIRECTORY</span>
              <h2 id="directory-title">
                {pair('按地区与教育理念浏览园所案例', 'Browse profiles by country and approach')}
              </h2>
            </div>
            <label className="home-search">
              <span aria-hidden="true">⌕</span>
              <span className="sr-only">{pair('搜索样本园所', 'Search school profiles')}</span>
              <SearchInput
                type="search"
                value={query}
                onValueChange={setQuery}
                placeholder={text('搜索园所、地区或教育理念…', 'Search school, location or approach…')}
                aria-label={text('搜索园所、地区或教育理念', 'Search school, location or approach')}
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label={text('清除搜索', 'Clear search')}>×</button>
              )}
            </label>
          </div>
          <div className="home-directory-toolbar">
            <div className="home-filter-tabs" role="group" aria-label="Filter schools by country">
              {filterButtons.map((filter) => (
                <button
                  className={
                    (filter.id === 'all' && countryFilter === 'all' && approachFilter === 'all') ||
                    (filter.id.startsWith('approach:') && countryFilter === 'all' && approachFilter === filter.id.slice(9)) ||
                    (filter.id === countryFilter && filter.id !== 'all' && approachFilter === 'all')
                      ? 'active'
                      : ''
                  }
                  key={filter.id}
                  type="button"
                  aria-pressed={
                    (filter.id === 'all' && countryFilter === 'all' && approachFilter === 'all') ||
                    (filter.id.startsWith('approach:') && countryFilter === 'all' && approachFilter === filter.id.slice(9)) ||
                    (filter.id === countryFilter && filter.id !== 'all' && approachFilter === 'all')
                  }
                  onClick={() => {
                    if (filter.id.startsWith('approach:')) {
                      setCountryFilter('all')
                      setApproachFilter(filter.id.slice(9))
                    } else {
                      setCountryFilter(filter.id)
                      setApproachFilter('all')
                    }
                  }}
                >
                  {pair(...filter.label)}
                </button>
              ))}
            </div>
            {(query || countryFilter !== 'all' || approachFilter !== 'all') && (
              <button className="home-filter-reset" type="button" onClick={resetFilters}>
                {pair('重置筛选', 'Reset filters')}
              </button>
            )}
            <span className="home-result-count">
              {pair(
                `显示 ${filteredSchools.length} / ${schools.length} 所`,
                `${filteredSchools.length} of ${schools.length} profiles`,
              )}
            </span>
          </div>
          {filteredSchools.length ? (
            <div className="home-school-grid" aria-live="polite">
              {filteredSchools.map((school) => (
                <Link
                  className="home-school-card"
                  to={`/${school.country}/centres/${school.id}`}
                  aria-labelledby={`home-school-${school.id}`}
                  key={school.id}
                >
                  <div className="home-school-meta">
                    <span className="home-school-code">{school.code}</span>
                    <span>{pair(...school.location)}</span>
                    <span>{pair(...school.ages)}</span>
                  </div>
                  <h3 id={`home-school-${school.id}`}>{pair(...school.name)}</h3>
                  <p className="home-school-original" lang={school.country === 'japan' ? 'ja' : undefined}>
                    {school.original !== school.name[1] && <>{school.original} <span aria-hidden="true">·</span> </>}
                    {pair(...school.approachLabel)}
                  </p>
                  <p className="home-school-summary">{pair(...school.summary)}</p>
                  <div className="home-school-bottom">
                    <span>{pair('核验日期', 'Checked')} {school.checked}</span>
                    <span className="home-school-profile-link">
                      {pair('查看档案', 'View profile')} <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="home-no-results">
              <p>{pair('未找到匹配的园所档案', 'No matching school profiles found')}</p>
              <button type="button" onClick={resetFilters}>{pair('清除筛选', 'Clear filters')}</button>
            </div>
          )}
          <p className="home-directory-note">
            {pair(
              '这是样本目录，并非全面名录或推荐排名。档案按原始出处整理，缺失信息保留为未知。',
              'This is a sample directory, not a comprehensive census or ranking. Profiles follow their cited sources; missing information remains unknown.',
            )}
          </p>
        </div>
      </section>

      <section className="home-context-section" aria-labelledby="profile-reading-title">
        <div className="home-wide-wrap home-context-grid">
          <div className="home-profile-anatomy">
            <span className="eyebrow">HOW TO READ A SCHOOL PROFILE</span>
            <h2 id="profile-reading-title">
              {pair(
                '一所园，不止一个名字。\n区分日常实践与制度背景。',
                'A school is more than a name.\nRead practice in its wider context.',
              )}
            </h2>
            <p className="home-context-intro">
              {pair(
                '每份档案围绕具体地点或学前项目整理，区分园所自己的教育方针与国家或地方政策。',
                'Each profile represents a specific site or early years programme. School statements are kept separate from national and local rules.',
              )}
            </p>
            <div className="home-profile-anatomy-list">
              {profileSections.map(([zhTitle, enTitle, zhText, enText], index) => (
                <div className="home-profile-anatomy-row" key={enTitle}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{pair(zhTitle, enTitle)}</h3>
                  <p>{pair(zhText, enText)}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="home-editorial-aside">
            <div className="home-operations-card">
              <div className="home-operations-photo">
                <img src={`${base}images/observer-materials.jpg`} alt="Illustrative early learning materials and observation notebook" />
                <span>{pair(...illustrativeCaption)}</span>
              </div>
              <div className="home-operations-content">
                <span className="eyebrow">OPERATIONS & MANAGEMENT</span>
                <h3>{pair('面向园长的实践框架', 'Field notes for centre directors')}</h3>
                {latestArticles.map((article) => (
                  <Link className="home-article-link" to={`/japan/operations/${article.id}`} key={article.id}>
                    <span>
                      <small>{pair(...article.category)} · {article.time} min</small>
                      <strong>{pair(...article.title)}</strong>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
