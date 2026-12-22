import { Link, useLocation, useNavigate } from 'react-router'
import { articles } from '../data/content'
import { countries } from '../data/countries'
import { filterSchools, schools } from '../data/schools'
import { schoolCaseMedia } from '../data/schoolCaseLayout'
import useLanguage from '../hooks/useLanguage'
import SearchInput from '../components/common/SearchInput'
import Icon from '../components/visit/VisitIcon'
import { localPhoto } from '../components/visit/visitPhotos'

const base = import.meta.env.BASE_URL + 'images/'
const visits = [
  {
    school: schools.find((s) => s.id === 'bing-nursery-school'),
    type: ['斯坦福大学附属研究幼儿园', 'University research preschool'],
    highlight: [
      '在斯坦福大学的宾幼儿学校，孩子们可以在沙地里开一家小店，也可以去露台唱歌。看看老师何时加入游戏。',
      'Follow a morning at Stanford, from a pretend shop in the sand yard to music on the patio. See when teachers join the play.',
    ],
    photo: import.meta.env.DEV
      ? localPhoto('bing-preview.local', 'stumps.jpg')
      : null,
    alt: [
      '孩子们在宾幼儿学校的树桩间练习平衡',
      'Children balancing on tree stumps at Bing',
    ],
    action: ['参访宾幼儿学校', 'Visit Bing'],
  },
  {
    school: schools.find((s) => s.id === 'fuji-kindergarten'),
    type: ['私立幼儿园', 'Private kindergarten'],
    highlight: [
      '沿着环形屋顶跑一圈，再回到教室。看看孩子们午餐时怎样轮流为同伴倒麦茶。',
      'Trace the rooftop running loop, then head back to class to see how children take turns serving barley tea at lunch.',
    ],
    photo: import.meta.env.DEV
      ? localPhoto('fuji-preview.local', 'top.jpg')
      : null,
    alt: [
      '俯瞰藤幼儿园的环形屋顶和庭院',
      'Fuji’s oval rooftop surrounding the courtyard',
    ],
    archive: schoolCaseMedia['fuji-kindergarten'][0],
    action: ['参访藤幼儿园', 'Visit Fuji'],
  },
]
const approaches = [
  ['play', '游戏本位', 'Play-based'],
  ['montessori', '蒙台梭利', 'Montessori'],
  ['reggio', '瑞吉欧启发式', 'Reggio-inspired'],
]
const visitPath = (school) => '/' + school.country + '/centres/' + school.id
function OriginalName({ school }) {
  const { mode } = useLanguage()
  if (school.country === 'japan')
    return <small lang="ja">{school.original}</small>
  if (mode === 'zh' || school.original !== school.name[1])
    return <small lang="en">{school.original}</small>
  return null
}

function FeaturedVisit({ visit }) {
  const { pair, text } = useLanguage()
  const { school, photo, archive } = visit
  const preview = Boolean(photo?.srcSet)
  const country = countries.find((c) => c.slug === school.country)
  const src = preview
    ? photo.url
    : base + (archive ? 'school-cases/' + archive.file : 'home/us-studio.webp')
  const alt = preview
    ? visit.alt
    : archive?.caption || [
        '教室示意图',
        'Illustration of a preschool classroom',
      ]
  return (
    <article>
      <Link
        className="pilot-link"
        to={visitPath(school)}
        aria-labelledby={'visit-' + school.id}
      >
        <div className="pilot-photo">
          <img
            src={src}
            srcSet={preview ? photo.srcSet : undefined}
            sizes={preview ? '(max-width: 720px) 92vw, 45vw' : undefined}
            alt={text(...alt)}
            loading="lazy"
            decoding="async"
          />
          <span className="pilot-country">{pair(...country.name)}</span>
          {!preview && !archive && (
            <small>{pair('教室示意图', 'Classroom illustration')}</small>
          )}
        </div>
        <div className="pilot-meta">
          <Icon name="pin" />
          {pair(...school.location)}
          <i />
          {pair(...visit.type)}
        </div>
        <h3 id={'visit-' + school.id}>{pair(...school.name)}</h3>
        <OriginalName school={school} />
        <p>{pair(...visit.highlight)}</p>
        <span className="journey-link">
          {pair(...visit.action)}
          <Icon name="right" />
        </span>
      </Link>
      {!preview && archive && (
        <small className="pilot-credit">
          {pair('历史照片（已裁切）', 'Archive photo (cropped)')} ·{' '}
          <a href={archive.source}>
            {archive.credit}, {archive.year}
          </a>{' '}
          · <a href={archive.license}>CC BY 2.0</a>
        </small>
      )}
    </article>
  )
}

function Directory() {
  const { pair, mode, text: languageText } = useLanguage()
  const text = (zh, en) =>
    mode === 'bilingual' ? zh + ' / ' + en : languageText(zh, en)
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const query = params.get('q') || ''
  const country = countries.some((c) => c.slug === params.get('country'))
    ? params.get('country')
    : 'all'
  const approach = approaches.some(([key]) => key === params.get('approach'))
    ? params.get('approach')
    : 'all'
  const filtered = filterSchools(
    schools.filter((s) => country === 'all' || s.country === country),
    { query, approach },
  )
  const update = (changes) => {
    const next = new URLSearchParams(location.search)
    for (const [key, value] of Object.entries(changes)) {
      if (!value || (value === 'all' && key !== 'q')) next.delete(key)
      else next.set(key, value)
    }
    navigate(
      {
        pathname: location.pathname,
        search: next.toString(),
        hash: '#school-directory',
      },
      { replace: true, preventScrollReset: true },
    )
  }
  const reset = () => update({ q: '', country: 'all', approach: 'all' })
  return (
    <section
      id="school-directory"
      className="visit-list"
      aria-labelledby="directory-title"
    >
      <div className="journey-wrap">
        <div className="journey-heading">
          <h2 id="directory-title">{pair('园所目录', 'School directory')}</h2>
          <div className="visit-search">
            <svg viewBox="0 0 24 24" className="i" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
            </svg>
            <SearchInput
              type="search"
              value={query}
              onValueChange={(value) => update({ q: value })}
              placeholder={text(
                '搜索园名或地点',
                'Search by school or location',
              )}
              aria-label={text(
                '搜索园名、地点或教学方式',
                'Search by school, location or approach',
              )}
            />
            {query && (
              <button
                type="button"
                onClick={() => update({ q: '' })}
                aria-label={text('清除搜索', 'Clear search')}
              >
                <Icon name="close" />
              </button>
            )}
          </div>
        </div>
        <div className="directory-options">
          <div
            className="directory-countries"
            role="group"
            aria-label={text('按国家筛选', 'Filter by country')}
          >
            {[{ slug: 'all', name: ['全部', 'All schools'] }, ...countries].map(
              ({ slug, name }) => (
                <button
                  key={slug}
                  type="button"
                  aria-pressed={country === slug}
                  onClick={() => update({ country: slug })}
                >
                  {pair(...name)}
                </button>
              ),
            )}
          </div>
          <select
            aria-label={text('教学方式', 'Teaching approach')}
            value={approach}
            onChange={(e) => update({ approach: e.target.value })}
          >
            <option value="all">
              {text('全部教学方式', 'All teaching approaches')}
            </option>
            {approaches.map(([id, zh, en]) => (
              <option value={id} key={id}>
                {text(zh, en)}
              </option>
            ))}
          </select>
          {(query || country !== 'all' || approach !== 'all') && (
            <button type="button" className="reset-visit-list" onClick={reset}>
              {pair('重置筛选', 'Reset filters')}
            </button>
          )}
          <span role="status">
            {pair(
              '显示 ' + filtered.length + ' / ' + schools.length + ' 所',
              filtered.length + ' of ' + schools.length + ' schools',
            )}
          </span>
        </div>
        <ul className="visit-rows">
          {filtered.map((school) => (
            <li key={school.id}>
              <Link
                to={visitPath(school)}
                aria-labelledby={'home-school-' + school.id}
              >
                <div className="visit-place">
                  {pair(
                    ...countries.find((c) => c.slug === school.country).name,
                  )}
                  <small>{pair(...school.location)}</small>
                </div>
                <div>
                  <h3 id={'home-school-' + school.id}>
                    {pair(...school.name)}
                  </h3>
                  <OriginalName school={school} />
                </div>
                <div className="visit-summary">
                  {pair(...school.summary)}
                  <small>
                    {pair(
                      ...school.ages.map(
                        (age, i) => school.approachLabel[i] + ' · ' + age,
                      ),
                    )}
                  </small>
                </div>
                <Icon name="right" />
              </Link>
            </li>
          ))}
        </ul>
        {!filtered.length && (
          <div className="empty-directory">
            <p>
              {pair(
                '没有符合条件的园所。请尝试其他名称或调整筛选条件。',
                'No schools match this search. Try another name or change the filters.',
              )}
            </p>
            <button type="button" onClick={reset}>
              {pair('查看全部园所', 'Show all schools')}
            </button>
          </div>
        )}
        <div className="directory-note">
          {pair(
            '这里收录的是园所案例。进入各园页面可查看作息、费用和原始资料。',
            'This collection features selected schools. Open a visit for schedules, fees and original sources.',
          )}
        </div>
      </div>
    </section>
  )
}
const topics = [
  ['', '园所目录', 'School visits'],
  ['overview', '全国与地区数据', 'National and regional data'],
  ['sector', '行业与政策', 'Sector and policy'],
  ['curriculum', '理念与课程', 'Curriculum'],
  ['operations', '经营与管理', 'Operations'],
  ['types', '机构类型', 'Provider types'],
  ['companies', '企业观察', 'Companies'],
  ['technology', '科技与服务', 'Technology'],
]
function FurtherReading() {
  const { pair, text } = useLanguage()
  return (
    <section
      className="journey-wrap explore-context"
      id="country-portals"
      aria-labelledby="country-title"
    >
      <div>
        <h2 id="country-title">{pair('各国幼教资料', 'Explore by country')}</h2>
        {countries.map((c) => (
          <div key={c.slug} className="context-links">
            <h3>
              <Link to={'/' + c.slug}>
                {pair(...c.name)} <Icon name="right" />
              </Link>
            </h3>
            <nav aria-label={text(c.name[0] + '专题', c.name[1] + ' topics')}>
              {topics.map(([path, zh, en]) => (
                <Link key={path} to={'/' + c.slug + (path ? '/' + path : '')}>
                  {pair(zh, en)}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <div>
        <h2>{pair('园长阅读', 'For school directors')}</h2>
        {articles.slice(0, 3).map((article) => (
          <Link
            className="director-reading"
            key={article.id}
            to={'/japan/operations/' + article.id}
          >
            <span>
              <small>
                {pair(...article.category)} ·{' '}
                {pair(article.time + ' 分钟', article.time + ' min')}
              </small>
              {pair(...article.title)}
            </span>
            <Icon name="right" />
          </Link>
        ))}
      </div>
    </section>
  )
}
export default function HomePage() {
  const { pair, mode, text, setMode } = useLanguage()
  const { search } = useLocation()
  return (
    <div className="visit-home" data-language={mode}>
      <section
        className="journey-wrap journey-hero"
        aria-labelledby="home-title"
      >
        <div className="journey-intro">
          <span className="journey-kicker" id="home-title">
            {pair('幼儿园线上参访', 'Virtual school visits')}
          </span>
          <h1>
            {mode !== 'en' && <span lang="zh-CN">走进美日幼儿园</span>}
            {mode !== 'zh' && (
              <span lang="en">
                Inside the preschools
                <br />
                in the U.S. and{' '}
                <span className="pencil-line">
                  Japan
                  <svg
                    viewBox="0 0 184 15"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path d="M3 12Q69 -3 180 6Q110 4 35 13" />
                  </svg>
                </span>
              </span>
            )}
          </h1>
          <p>
            {pair(
              '走进教室，跟着孩子过一天。看看老师怎样引导游戏，园长怎样安排人员、收费与托管。',
              'Step into the classroom and follow a child’s day. See how teachers guide play and how each school manages staffing, fees and care.',
            )}
          </p>
          <div className="visit-actions-home">
            <Link to="/united-states">
              {pair('参访美国幼儿园', 'Visit U.S. Preschools')}
              <Icon name="right" />
            </Link>
            <Link to="/japan">
              {pair('参访日本幼儿园', 'Visit Japanese Preschools')}
              <Icon name="right" />
            </Link>
          </div>
        </div>
        <figure>
          <svg className="morning-sun" aria-hidden="true" viewBox="0 0 100 100">
            <path d="M20 61Q17 31 46 28Q69 26 70 51Q70 72 48 76Q26 76 20 61ZM23 18L15 7M47 16L49 2M69 22L80 11M83 41L97 38M84 62L96 67M72 81L81 94M51 88L52 98M27 84L21 96M12 72L3 78M9 50L1 48M12 33L3 27" />
          </svg>
          <img
            fetchPriority="high"
            width="1360"
            height="759"
            src={base + 'home/classroom-1360.webp'}
            srcSet={
              base +
              'home/classroom-720.webp 720w, ' +
              base +
              'home/classroom-1360.webp 1360w'
            }
            sizes="(max-width: 850px) 92vw, (max-width: 1250px) 730px, 54vw"
            alt={text(
              '木质桌椅旁的教室通向花园',
              'A wood-furnished classroom opening onto a garden',
            )}
          />
          <figcaption>
            {pair('教室环境示意图', 'Illustrative classroom')}
          </figcaption>
        </figure>
      </section>
      <section
        className="journey-wrap pilot-visits"
        aria-labelledby="featured-visits"
      >
        <div className="journey-heading">
          <h2 id="featured-visits">
            {pair('精选园所参访', 'Featured visits')}
          </h2>
          <Link
            className="journey-link"
            to={{ search, hash: '#school-directory' }}
          >
            {pair(
              '浏览全部 ' + schools.length + ' 所园',
              'All ' + schools.length + ' schools',
            )}
            <Icon name="down" />
          </Link>
        </div>
        <div className="pilot-duo">
          {visits.map((visit) => (
            <FeaturedVisit key={visit.school.id} visit={visit} />
          ))}
        </div>
      </section>
      <Directory />
      <FurtherReading />
      <div
        className="journey-wrap reading-options"
        role="group"
        aria-label={text('阅读语言', 'Reading language')}
      >
        <span>{pair('阅读语言', 'Reading language')}</span>
        {[
          ['zh', '中文'],
          ['en', 'English'],
          ['bilingual', '中 + EN'],
        ].map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
          >
            {label}
          </button>
        ))}
        <Link className="journey-link" to="/about">
          {pair('资料来源与核验方法', 'How we check sources')}
          <Icon name="right" />
        </Link>
      </div>
    </div>
  )
}
