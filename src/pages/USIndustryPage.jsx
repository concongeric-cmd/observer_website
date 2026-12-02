import { use } from 'react'
import {
  Link,
  Navigate,
  NavLink,
  useParams,
  useSearchParams,
} from 'react-router'
import useLanguage from '../hooks/useLanguage'
import SearchInput from '../components/common/SearchInput'
import ResearchChart from '../components/research/ResearchChart'
import NationalDataHeader from '../components/research/NationalDataHeader'
import ResearchTopicList from '../components/research/ResearchTopicList'
import {
  USIndustryBlocks,
  USIndustryFigure,
  USIndustryReferences,
  USIndustrySources,
  USSourceLinks,
} from '../components/research/USIndustryContent'
import {
  industryChapterSources,
  loadUSIndustryVolume,
  matchesUSStateSearch,
  usIndustryBase as base,
  usIndustryCutoff,
  usIndustrySections,
  usIndustryStates,
  usIndustryTopicPath,
  usIndustryTopics,
  usIndustryVolumes,
} from '../data/usIndustryReport'
import cardSummaries from '../data/usIndustryCardSummaries'
import sources from '../data/us-industry/sources.json'
import supplement from '../data/us-industry/supplement.json'
import { matchesSearch, searchTerms } from '../data/search'
import { schools } from '../data/schools'
import NotFoundPage from './NotFoundPage'

const dataNavigation = [
  ['/overview', '全国概况', 'National overview'],
  ['/regions', '州级数据', 'State data'],
  ['/research', '研究目录', 'Research library'],
  ['/research/figures', '图表', 'Figures'],
  ['/research/sources', '来源', 'Sources'],
]

const metrics = {
  coverage4: {
    label: ['4岁公共学前教育覆盖率', 'Public Pre-K coverage at age four'],
    short: ['4岁覆盖率', 'Age four coverage'],
    format: '%',
    period: '2024–2025',
    source: '72',
  },
  coverage3: {
    label: ['3岁公共学前教育覆盖率', 'Public Pre-K coverage at age three'],
    short: ['3岁覆盖率', 'Age three coverage'],
    format: '%',
    period: '2024–2025',
    source: '72',
  },
  enrolled34: {
    label: [
      '3岁和4岁公共学前教育入读人数',
      'Three- and four-year-olds enrolled in public Pre-K',
    ],
    short: ['3至4岁入读人数', 'Ages three and four enrolled'],
    format: 'count',
    period: '2024–2025',
    source: '72',
  },
  statePerChild: {
    label: ['公共学前教育人均州拨款', 'State funding per public Pre-K child'],
    short: ['人均州拨款', 'State funding per child'],
    format: 'USD',
    period: '2024–2025',
    source: '72',
  },
  centerInfant: {
    label: ['中心式婴儿照护平均报价', 'Average center-based infant care price'],
    short: ['中心式婴儿照护', 'Center-based infant care'],
    format: 'USD',
    period: '2025',
    source: '76',
  },
  familyInfant: {
    label: [
      '家庭托育婴儿照护平均报价',
      'Average family child care price for infants',
    ],
    short: ['家庭婴儿照护', 'Family child care for infants'],
    format: 'USD',
    period: '2025',
    source: '76',
  },
}
const metricKeys = Object.keys(metrics)
const priceScope = [
  '报告中的平均年度报价。各地数据采集方法可能不同。费用不代表家庭补贴后的实际支出。',
  'Average annual quoted prices in the report. Collection methods can vary by jurisdiction. These are quoted prices before household subsidies.',
]
const preKScope = [
  'NIEER 年鉴所涵盖的州资助学前教育项目，分年龄按各地人口计算覆盖率。',
  'State-funded Pre-K programs covered by the NIEER Yearbook. Coverage uses the jurisdiction’s population in each age group.',
]
const missing = ['未报告', 'Not reported']
const pageSize = 10

function DataNavigation() {
  const { pair, text } = useLanguage()
  return (
    <nav
      className="research-nav"
      aria-label={text('美国研究导航', 'U.S. research navigation')}
    >
      {dataNavigation.map(([path, zh, en]) => (
        <NavLink key={path} to={base + path} end={path !== '/regions'}>
          {pair(zh, en)}
        </NavLink>
      ))}
    </nav>
  )
}

function DataHeader({ title, pageHeading = false }) {
  const { pair } = useLanguage()
  const Heading = pageHeading ? 'h1' : 'h2'
  return (
    <header className="national-data-header">
      <div className="section-heading country-tab-heading">
        <div>
          <span className="eyebrow">
            {pair('美国幼教行业报告', 'U.S. EARLY CHILDHOOD INDUSTRY REPORT')}
          </span>
          <Heading>{pair(...title)}</Heading>
        </div>
      </div>
      <DataNavigation />
    </header>
  )
}

function ReportLanguage() {
  const { pair } = useLanguage()
  return (
    <p className="research-small">
      {pair(
        '图表和数据表提供英文标注，中文原图可展开查看。',
        'Charts and data tables have English labels. The original Chinese figures are available to expand.',
      )}
    </p>
  )
}

function TopicLinks({ topics }) {
  const { pair } = useLanguage()
  return (
    <div className="research-topic-list">
      {topics.map((topic) => (
        <Link
          key={topic.id}
          to={usIndustryTopicPath(topic)}
          className="research-topic-link"
        >
          <span className="research-small">
            {pair('报告章节', 'Report chapter')} · {topic.volume}.{topic.number}
          </span>
          <h3>{pair(...topic.title)}</h3>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  )
}

function Library() {
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <DataHeader
        title={['美国幼教研究目录', 'U.S. early childhood research library']}
        pageHeading
      />
      <ResearchTopicList
        topics={usIndustryTopics}
        getTopicPath={usIndustryTopicPath}
        matchesTopic={(topic, terms) =>
          topic.stateId
            ? matchesUSStateSearch(topic.stateId, topic.title, terms)
            : matchesSearch(
                [...topic.title, ...(cardSummaries[topic.id] || [])],
                terms,
              )
        }
        searchLabel={['搜索研究主题或州名', 'Search topics or states']}
        volumeOptions={usIndustryVolumes}
        sectionOptions={usIndustrySections}
      />
    </section>
  )
}

function Chapter({ topic }) {
  const { pair } = useLanguage()
  const sections = use(loadUSIndustryVolume(topic.volume))
  const blocks = sections[topic.id]
  const section = usIndustrySections.find(([id]) => topic.section === id)
  return (
    <article className="research-page research-article us-industry-article">
      <Link
        className="research-back"
        to={base + '/research?volume=' + topic.volume}
      >
        ← {pair('返回该卷研究目录', 'Back to this report volume')}
      </Link>
      <header>
        <span className="eyebrow">
          {pair('美国幼教行业报告', 'U.S. EARLY CHILDHOOD INDUSTRY REPORT')} ·{' '}
          {topic.volume}.{topic.number}
        </span>
        <h1>{pair(...topic.title)}</h1>
        <p className="research-small">
          {pair('报告资料基准日', 'Report reference date')} · {usIndustryCutoff}
        </p>
      </header>
      <ReportLanguage />
      <p className="us-industry-related">
        <Link to={base + '/' + section[0]}>
          {pair(section[1], section[2])} →
        </Link>
        {['volume-1-s8', 'volume-2-s8'].includes(topic.id) && (
          <Link to={base + '/companies/bright-horizons'}>
            {pair(
              'Bright Horizons 企业档案',
              'Bright Horizons company profile',
            )}{' '}
            →
          </Link>
        )}
      </p>
      <USIndustryBlocks blocks={blocks} />
      <USIndustryReferences ids={industryChapterSources(blocks)} />
    </article>
  )
}

const overviewStats = [
  {
    value: ['约37%', 'About 37%'],
    label: [
      '4岁儿童参加州资助学前教育的比例',
      'Four-year-olds in state-funded Pre-K',
    ],
    note: [
      '2024–2025学年 · 占全美4岁儿童人口的比例',
      '2024–2025 school year · share of the U.S. four-year-old population',
    ],
    source: '13',
  },
  {
    value: ['约9%', 'About 9%'],
    label: [
      '3岁儿童参加州资助学前教育的比例',
      'Three-year-olds in state-funded Pre-K',
    ],
    note: [
      '2024–2025学年 · 占全美3岁儿童人口的比例',
      '2024–2025 school year · share of the U.S. three-year-old population',
    ],
    source: '13',
  },
  {
    value: ['$13,184', '$13,184'],
    label: ['全国平均年度托育价格', 'National average annual child care price'],
    note: [
      '2025年 · 根据47个州价格数据估算，单位为美元',
      '2025 · estimated from price data for 47 states, in USD',
    ],
    source: '14',
  },
]

function NationalOverview() {
  const { pair } = useLanguage()
  const market = use(loadUSIndustryVolume(2))
  const figures = market['volume-2-s1'].filter(
    (block) => block.type === 'figure',
  )
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <NationalDataHeader navigation={<DataNavigation />} />
      <h2>{pair('美国托育服务概况', 'U.S. child care at a glance')}</h2>
      <p>
        {pair(
          '不同来源分别统计企业营收、托育中心和公共学前教育覆盖率。先核对每项数据的服务范围和统计期，再比较数字。',
          'The report uses separate measures for industry revenue, child care centers and public Pre-K coverage. Each figure identifies the services and period it covers.',
        )}
      </p>
      <dl className="research-metrics us-overview-metrics">
        {overviewStats.map(({ value, label, note, source }) => (
          <div key={label[1]}>
            <dt>{pair(...label)}</dt>
            <dd>{pair(...value)}</dd>
            <dd className="us-metric-note">
              <a
                href={sources[source].urls[0]}
                title={sources[source].title}
                target="_blank"
                rel="noreferrer"
              >
                {pair(...note)}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <div className="research-chart-grid">
        {figures.slice(0, 2).map((block) => (
          <USIndustryFigure block={block} key={block.id} />
        ))}
      </div>
      <TopicLinks
        topics={usIndustryTopics.filter(({ id }) =>
          ['volume-1-s3', 'volume-2-s1', 'volume-5-s3'].includes(id),
        )}
      />
      <Link className="us-industry-link" to={base + '/regions'}>
        {pair(
          '比较50个州和华盛顿特区',
          'Compare the 50 states and Washington, DC',
        )}{' '}
        →
      </Link>
    </section>
  )
}

function formatMetric(value, format) {
  const number = value.toLocaleString('en-US', { maximumFractionDigits: 2 })
  if (format === 'USD') return '$' + number
  return format === '%' ? number + '%' : number
}

function StateDirectory() {
  const { pair, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const terms = searchTerms(query)
  const requestedMetric = params.get('metric')
  const metric = metricKeys.includes(requestedMetric)
    ? requestedMetric
    : 'coverage4'
  const config = metrics[metric]
  const states = usIndustryStates
    .filter(({ id, name }) => matchesUSStateSearch(id, name, terms))
    .sort((a, b) => (b.metrics[metric] ?? -1) - (a.metrics[metric] ?? -1))
  const ranked = states
    .filter((state) => state.metrics[metric] !== null)
    .slice(0, 8)
  const pageCount = Math.max(1, Math.ceil(states.length / pageSize))
  const page = Math.min(
    pageCount,
    Math.max(1, Number.parseInt(params.get('page'), 10) || 1),
  )
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (key !== 'page') next.delete('page')
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const stateLinksSearch = params.toString()
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <NationalDataHeader navigation={<DataNavigation />} />
      <h2>
        {pair('比较各州与华盛顿特区', 'Compare states and Washington, DC')}
      </h2>
      <p>
        {pair(
          '学前教育数据来自2024–2025学年，托育价格为2025年平均年度报价。未报告的价格单独标示。',
          'Public Pre-K data cover the 2024–2025 school year. Child care prices are average annual quotes for 2025, with missing quotes marked in the table.',
        )}
      </p>
      <div className="research-filters">
        <label>
          {pair('搜索州名', 'Search states')}
          <SearchInput
            type="search"
            value={query}
            onValueChange={(value) => update('q', value)}
          />
        </label>
        <label>
          {pair('排序与图表指标', 'Sort and chart measure')}
          <select
            value={metric}
            onChange={(event) => update('metric', event.target.value)}
          >
            {metricKeys.map((key) => (
              <option key={key} value={key}>
                {text(...metrics[key].label)}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => setParams({})}>
          {pair('重置', 'Reset')}
        </button>
      </div>
      <p role="status">
        {pair(
          `显示 ${states.length} / 51 个州或地区`,
          `${states.length} of 51 jurisdictions`,
        )}
      </p>
      {ranked.length > 0 && (
        <ResearchChart
          title={config.label}
          rows={ranked.map((state) => ({
            label: state.name,
            value: state.metrics[metric],
          }))}
          unit={
            config.format === '%'
              ? ['百分比', '%']
              : config.format === 'USD'
                ? ['美元', 'USD']
                : ['儿童人数', 'Children']
          }
          period={config.period}
          scope={
            config.source === '76'
              ? priceScope
              : metric === 'statePerChild'
                ? [
                    '年鉴所定义的州资助学前教育项目人均州拨款。',
                    'State funding per child enrolled in public Pre-K, using the Yearbook denominator.',
                  ]
                : metric === 'enrolled34'
                  ? [
                      'NIEER年鉴所涵盖的州资助学前教育项目中3岁和4岁入读人数。',
                      'Enrollment of three- and four-year-olds in state-funded Pre-K programs covered by NIEER.',
                    ]
                  : preKScope
          }
          scaleMax={config.format === '%' ? 100 : 0}
          note={[
            '最多显示当前筛选中已报告的前8项。',
            'Shows up to eight of the highest reported values in the current selection.',
          ]}
          sourceLinks={<USSourceLinks ids={[config.source]} />}
        />
      )}
      <div className="regional-data-table-card">
        <p className="us-state-table-hint research-small">
          {pair(
            '横向滚动查看全部指标。',
            'Scroll sideways to see every measure.',
          )}
        </p>
        <div
          className="research-table-scroll us-industry-table us-state-table"
          role="region"
          tabIndex={0}
          aria-label={text('州级统计表', 'State statistics')}
        >
          <table>
            <caption>
              {pair(
                '州级学前教育与托育价格',
                'State Pre-K and child care prices',
              )}
            </caption>
            <thead>
              <tr>
                <th scope="col">{pair('州或地区', 'Jurisdiction')}</th>
                {metricKeys.map((key) => (
                  <th
                    key={key}
                    scope="col"
                    aria-sort={metric === key ? 'descending' : undefined}
                  >
                    {pair(...metrics[key].short)}
                    <small>
                      {metrics[key].period} ·{' '}
                      {metrics[key].format === 'count'
                        ? text('儿童人数', 'children')
                        : metrics[key].format}
                    </small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {states
                .slice((page - 1) * pageSize, page * pageSize)
                .map((state) => (
                  <tr key={state.id}>
                    <th scope="row">
                      <Link
                        to={
                          base +
                          '/regions/' +
                          state.id +
                          (stateLinksSearch ? '?' + stateLinksSearch : '')
                        }
                      >
                        {pair(...state.name)}
                        {' ↗'}
                      </Link>
                    </th>
                    {metricKeys.map((key) => (
                      <td key={key}>
                        {state.metrics[key] === null
                          ? pair(...missing)
                          : formatMetric(
                              state.metrics[key],
                              metrics[key].format,
                            )}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {!states.length && (
          <p>{pair('没有符合条件的州。', 'No matching jurisdictions.')}</p>
        )}
        {pageCount > 1 && (
          <div
            className="national-data-pagination"
            role="group"
            aria-label={text('州级数据分页', 'State data pagination')}
          >
            <button
              type="button"
              disabled={page === 1}
              onClick={() =>
                update('page', page - 1 === 1 ? '' : String(page - 1))
              }
            >
              {pair('上一页', 'Previous')}
            </button>
            <span role="status">
              {pair(
                `第 ${page} 页，共 ${pageCount} 页`,
                `Page ${page} of ${pageCount}`,
              )}
            </span>
            <button
              type="button"
              disabled={page === pageCount}
              onClick={() => update('page', String(page + 1))}
            >
              {pair('下一页', 'Next')}
            </button>
          </div>
        )}
      </div>
      <USIndustryReferences ids={['72', '76']} />
      <Link className="us-industry-link" to={base + '/research?volume=7'}>
        {pair(
          '按报告顺序浏览全部州级档案',
          'Browse all state profiles in report order',
        )}{' '}
        →
      </Link>
    </section>
  )
}

const statePrices = [
  ['centerInfant', '中心式婴儿照护', 'Center-based infant care'],
  ['centerToddler', '中心式幼儿照护', 'Center-based toddler care'],
  ['centerAge4', '中心式4岁儿童照护', 'Center-based care, age four'],
  ['familyInfant', '家庭式婴儿照护', 'Family child care, infant'],
  ['familyAge4', '家庭式4岁儿童照护', 'Family child care, age four'],
]

function StateProfile({ state }) {
  const { pair } = useLanguage()
  const [params] = useSearchParams()
  const blocks = use(loadUSIndustryVolume(7))[state.topicId]
  const localSchools = schools.filter(
    (school) =>
      school.country === 'united-states' && school.region === state.id,
  )
  return (
    <article className="country-topic-content research-page national-data-workspace us-industry-page">
      <DataHeader title={['州级档案', 'State Profiles']} />
      <Link
        className="research-back"
        to={base + '/regions' + (params.size ? '?' + params : '')}
      >
        ← {pair('返回州级数据表', 'Back to state data')}
      </Link>
      <h2>{pair(...state.name)}</h2>
      <div className="research-chart-grid">
        <ResearchChart
          title={['公共学前教育覆盖率', 'Public Pre-K coverage']}
          rows={[
            { label: ['4岁儿童', 'Age four'], value: state.metrics.coverage4 },
            { label: ['3岁儿童', 'Age three'], value: state.metrics.coverage3 },
          ]}
          unit={['相应年龄儿童的百分比', '% of children in each age group']}
          period="2024–2025"
          scope={preKScope}
          sourceLinks={<USSourceLinks ids={['72']} />}
          scaleMax={100}
          missingLabel={missing}
        />
        <ResearchChart
          title={[
            '平均年度托育报价',
            'Average quoted annual child care prices',
          ]}
          rows={statePrices.map(([key, zh, en]) => ({
            label: [zh, en],
            value: state.metrics[key],
          }))}
          unit={['每名儿童每年美元', 'USD per child per year']}
          period="2025"
          scope={priceScope}
          sourceLinks={<USSourceLinks ids={['76']} />}
          missingLabel={missing}
        />
      </div>
      {localSchools.length > 0 && (
        <section className="us-industry-related">
          <h3>
            {pair('本网站在当地的园所案例', 'School profiles in this state')}
          </h3>
          {localSchools.map((school) => (
            <Link key={school.id} to={base + '/centres/' + school.id}>
              {pair(...school.name)} →
            </Link>
          ))}
        </section>
      )}
      <ReportLanguage />
      <USIndustryBlocks blocks={blocks} state />
      <USIndustryReferences ids={industryChapterSources(blocks)} />
    </article>
  )
}

function FiguresPage() {
  const { pair } = useLanguage()
  const market = use(loadUSIndustryVolume(2))
  const workforce = use(loadUSIndustryVolume(3))
  const programs = use(loadUSIndustryVolume(5))
  const figures = [market, workforce, programs]
    .flatMap((volume) => Object.values(volume).flat())
    .filter(({ type }) => type === 'figure')
    .concat(supplement)
    .sort((a, b) => a.id.localeCompare(b.id))
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <DataHeader title={['美国报告图表', 'U.S. report figures']} pageHeading />
      <ReportLanguage />
      <p>
        <Link className="us-industry-link" to={base + '/regions'}>
          {pair(
            '各州原图见对应的州级档案',
            'See original state figures in each state profile',
          )}{' '}
          →
        </Link>
      </p>
      <div className="research-chart-grid">
        {figures.map((block) => (
          <USIndustryFigure key={block.id} block={block} />
        ))}
      </div>
    </section>
  )
}

function SourcesPage() {
  const { pair } = useLanguage()
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <DataHeader title={['美国报告来源', 'U.S. report sources']} pageHeading />
      <p>
        {pair(
          '报告资料基准日为2026年10月15日，汇编日期为10月16日。来源说明区分官方统计、企业披露、行业资料和研究证据。',
          'The report’s reference date is October 15, 2026, and its compilation date is October 16. Source notes distinguish government data, company disclosures, professional frameworks and research evidence.',
        )}
      </p>
      <USIndustrySources />
    </section>
  )
}

export default function USIndustryPage({ view }) {
  const { countrySlug, regionId, topicId } = useParams()
  const [params] = useSearchParams()
  if (countrySlug !== 'united-states') return <NotFoundPage />
  if (view === 'overview') return <NationalOverview />
  if (view === 'regions' && !regionId) return <StateDirectory />
  if (regionId) {
    const state = usIndustryStates.find(({ id }) => id === regionId)
    return state ? <StateProfile state={state} /> : <NotFoundPage />
  }
  if (topicId === 'figures') return <FiguresPage />
  if (topicId === 'sources') return <SourcesPage />
  if (!topicId) return <Library />
  const topic = usIndustryTopics.find(({ id }) => id === topicId)
  if (!topic) return <NotFoundPage />
  if (topic.stateId)
    return (
      <Navigate
        to={usIndustryTopicPath(topic) + (params.size ? '?' + params : '')}
        replace
      />
    )
  return <Chapter topic={topic} />
}
