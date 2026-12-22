import { Suspense, use } from 'react'
import ResearchNavigation from '../components/research/ResearchNavigation'
import SourceIndex from '../components/research/SourceIndex'
import OverviewReading from '../components/research/OverviewReading'
import USIndustryTopicDetail from '../components/research/USIndustryTopicDetail'
import {
  Link,
  Navigate,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router'
import useLanguage from '../hooks/useLanguage'
import RegionalComparison from '../components/research/RegionalComparison'
import ResearchChart from '../components/research/ResearchChart'
import NationalDataHeader from '../components/research/NationalDataHeader'
import ResearchTopicList from '../components/research/ResearchTopicList'
import {
  USIndustryBlocks,
  USIndustryFigure,
  USIndustryReferences,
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
import { matchesSearch } from '../data/search'
import { schools } from '../data/schools'
import NotFoundPage from './NotFoundPage'

const metrics = {
  coverage4: {
    label: ['4岁公共学前教育覆盖率', 'Four-year-olds in state-funded Pre-K'],
    short: ['4岁覆盖率', 'Pre-K at age 4'],
    format: '%',
    period: '2024–2025',
    source: '72',
  },
  coverage3: {
    label: ['3岁公共学前教育覆盖率', 'Three-year-olds in state-funded Pre-K'],
    short: ['3岁覆盖率', 'Pre-K at age 3'],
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
    label: ['公共学前教育人均州拨款', 'State funding per Pre-K student'],
    short: ['人均州拨款', 'State funding per child'],
    format: 'USD',
    period: '2024–2025',
    source: '72',
  },
  centerInfant: {
    label: ['中心式婴儿照护平均报价', 'Annual infant care price at a center'],
    short: ['中心式婴儿照护', 'Center-based infant care'],
    format: 'USD',
    period: '2025',
    source: '76',
  },
  familyInfant: {
    label: [
      '家庭托育婴儿照护平均报价',
      'Annual infant care price in a home-based program',
    ],
    short: ['家庭婴儿照护', 'Family child care for infants'],
    format: 'USD',
    period: '2025',
    source: '76',
  },
}
const priceScope = [
  '报告中的平均年度报价。各地数据采集方法可能不同。费用不代表家庭补贴后的实际支出。',
  'Annual prices before family subsidies. States collect prices in different ways.',
]
const preKScope = [
  'NIEER 年鉴所涵盖的州资助学前教育项目，分年龄按各地人口计算覆盖率。',
  'The share of children in each age group enrolled in state-funded Pre-K, as reported by NIEER.',
]
const missing = ['未报告', 'Not reported']

function DataNavigation({ active }) {
  return (
    <ResearchNavigation
      active={active}
      sources={Object.keys(sources).length}
      volumes={usIndustryVolumes.length}
    />
  )
}

function OverviewWorkspace() {
  const [params] = useSearchParams()
  const active = ['states', 'library', 'figures', 'sources'].includes(
    params.get('view'),
  )
    ? params.get('view')
    : 'overview'
  const Panel = {
    overview: NationalOverview,
    states: StateDirectory,
    library: Library,
    figures: FiguresPage,
    sources: SourcesPage,
  }[active]
  const { pair } = useLanguage()
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      <NationalDataHeader navigation={<DataNavigation active={active} />} />
      <div id="report-view">
        <Suspense
          fallback={<p role="status">{pair('正在加载…', 'Loading…')}</p>}
        >
          <Panel embedded />
        </Suspense>
      </div>
    </section>
  )
}

function DataPanel({ embedded, title, children }) {
  const { pair } = useLanguage()
  if (embedded)
    return (
      <>
        {title && <h2>{pair(...title)}</h2>}
        {children}
      </>
    )
  return (
    <section className="country-topic-content research-page national-data-workspace us-industry-page">
      {title ? (
        <DataHeader title={title} pageHeading />
      ) : (
        <NationalDataHeader navigation={<DataNavigation />} />
      )}
      {children}
    </section>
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

const overviewChapters = usIndustryTopics.filter(({ id }) =>
  ['volume-1-s3', 'volume-2-s1', 'volume-5-s3'].includes(id),
)

function Library({ embedded = false }) {
  return (
    <DataPanel
      embedded={embedded}
      title={['美国幼教研究目录', 'U.S. early childhood research library']}
    >
      <ResearchTopicList
        topics={usIndustryTopics}
        summaries={cardSummaries}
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
    </DataPanel>
  )
}

function Chapter({ topic }) {
  const { state } = useLocation()
  const { pair } = useLanguage()
  const sections = use(loadUSIndustryVolume(topic.volume))
  const blocks = sections[topic.id]
  const section = usIndustrySections.find(([id]) => topic.section === id)
  return (
    <article className="research-page research-article us-industry-article">
      <Link
        className="research-back"
        state={{ directorySearch: state?.directorySearch }}
        to={state?.libraryReturn || base + '/research?volume=' + topic.volume}
      >
        ← {pair('返回研究目录', 'Back to research library')}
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
    note: ['2024–2025学年 · NIEER ↗', '2024–25 school year · NIEER ↗'],
    source: '13',
  },
  {
    value: ['约9%', 'About 9%'],
    label: [
      '3岁儿童参加州资助学前教育的比例',
      'Three-year-olds in state-funded Pre-K',
    ],
    note: ['2024–2025学年 · NIEER ↗', '2024–25 school year · NIEER ↗'],
    source: '13',
  },
  {
    value: ['$13,184', '$13,184'],
    label: ['全国平均年度托育价格', 'National average annual child care price'],
    note: [
      '2025年 · 根据47个州价格数据估算，单位为美元',
      '2025 · estimate based on 47 states ↗',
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
    <>
      <h2>{pair('美国托育服务概况', 'U.S. child care at a glance')}</h2>
      <p>
        {pair(
          '每100名4岁儿童中约有37名参加州资助的学前教育，3岁儿童中约有9名。全国托育价格估算涵盖更广的服务。',
          'About 37 in 100 four-year-olds attended state-funded Pre-K, compared with 9 in 100 three-year-olds. The national price estimate covers child care more broadly.',
        )}
      </p>
      <dl className="research-metrics us-overview-metrics national-strip">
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
      <h2>{pair('托育行业的规模', 'How large is the child care sector?')}</h2>
      <div className="research-chart-grid">
        {figures.slice(0, 2).map((block) => (
          <USIndustryFigure block={block} key={block.id} />
        ))}
      </div>
      <OverviewReading
        base={base}
        chapters={overviewChapters}
        summaries={cardSummaries}
        renderDetails={(topic) => <USIndustryTopicDetail topic={topic} />}
      />
    </>
  )
}

function StateDirectory({ embedded = false }) {
  const { pair } = useLanguage()
  const { state } = useLocation()
  return (
    <DataPanel embedded={embedded}>
      <RegionalComparison
        records={usIndustryStates}
        metrics={metrics}
        matches={matchesUSStateSearch}
      >
        <div className="data-citations">
          <USIndustryReferences ids={['72', '76']} />
          <Link to={base + '/research?volume=7'} state={state}>
            {pair('浏览州级档案', 'Browse state profiles')} →
          </Link>
        </div>
      </RegionalComparison>
    </DataPanel>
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
  const { state: origin } = useLocation()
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
        state={{ directorySearch: origin?.directorySearch }}
        to={
          origin?.dataReturn ||
          origin?.libraryReturn ||
          base + '/regions' + (params.size ? '?' + params : '')
        }
      >
        ←{' '}
        {origin?.libraryReturn
          ? pair('返回研究目录', 'Back to research library')
          : pair('返回州级数据表', 'Back to state data')}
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

function FiguresPage({ embedded = false }) {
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
    <DataPanel
      embedded={embedded}
      title={['美国报告图表', 'U.S. report figures']}
    >
      <ReportLanguage />
      <p>
        <Link className="us-industry-link" to={base + '/regions'}>
          {pair(
            '查看各州图表',
            'View charts by state',
          )}{' '}
          →
        </Link>
      </p>
      <div className="figure-collection">
        {figures.map((block, i) => (
          <details key={block.id}>
            <summary>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {block.title}
            </summary>
            <USIndustryFigure block={block} />
          </details>
        ))}
      </div>
    </DataPanel>
  )
}

function SourcesPage({ embedded = false }) {
  const { pair } = useLanguage()
  return (
    <DataPanel
      embedded={embedded}
      title={['美国报告来源', 'U.S. report sources']}
    >
      <p>
        {pair(
          '按出版机构、标题或网站搜索。报告资料截至2026年10月15日。',
          'Search by publisher, title or website. The report covers sources available by October 15, 2026.',
        )}
      </p>
      <SourceIndex sources={sources} />
    </DataPanel>
  )
}

export default function USIndustryPage({ view }) {
  const { countrySlug, regionId, topicId } = useParams()
  const [params] = useSearchParams()
  if (countrySlug !== 'united-states') return <NotFoundPage />
  if (view === 'overview') return <OverviewWorkspace />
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
