import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import { japanResearchReport as report } from '../data/japanResearchReport'
import {
  researchVolumeTitles,
  regionalGroups,
} from '../data/japanResearchPresentation'
import { schools } from '../data/schools'
import useLanguage from '../hooks/useLanguage'
import NationalDataHeader from '../components/research/NationalDataHeader'
import ResearchChart from '../components/research/ResearchChart'
import {
  ResearchBlocks,
  ResearchSources,
  ResearchSourceLinks,
  OriginalLanguageNotice,
} from '../components/research/ResearchContent'
import NotFoundPage from './NotFoundPage'
import { prefectureNameInChinese } from '../data/prefectureNames'
import RegionalComparison from '../components/research/RegionalComparison'
import ResearchNavigation from '../components/research/ResearchNavigation'

const format = (value) =>
  value === null
    ? '—'
    : value.toLocaleString('en-US', { maximumFractionDigits: 2 })
const prefectures = report.regions.map((r) => ({
  ...r,
  name: [prefectureNameInChinese(r.name[0]), r.name[1]],
}))
const metricNames = {
  capacity: ['核定名额', 'Childcare places'],
  children: ['在园儿童', 'Children enrolled'],
  utilisation: ['名额使用率', 'Share of places used'],
  facilities: ['保育设施', 'Childcare facilities'],
  waiting: ['等待入园儿童', 'Children on the waiting list'],
  previousWaiting: ['上年等待入园儿童', 'Children waiting a year earlier'],
  waitingChange: ['等待人数变化', 'Change in children waiting'],
}
const metrics = Object.fromEntries(
  Object.entries(metricNames).map(([key, label]) => [
    key,
    {
      label,
      short: label,
      format:
        key === 'utilisation'
          ? '%'
          : key === 'waitingChange'
            ? 'change'
            : 'count',
      period:
        key === 'waitingChange'
          ? '2025–26'
          : key === 'previousWaiting'
            ? '2025-04-01'
            : '2026-04-01',
    },
  ]),
)
function JapanDataHeader() {
  return (
    <NationalDataHeader
      navigation={
        <ResearchNavigation
          japan
          sources={Object.keys(report.sources).length}
          volumes={Object.keys(researchVolumeTitles).length}
        />
      }
    />
  )
}
export default function JapanRegionsPage({ embedded = false }) {
  const { regionId, countrySlug } = useParams()
  const { pair } = useLanguage()
  const { state } = useLocation()
  const [params] = useSearchParams()
  if (countrySlug !== 'japan') return <NotFoundPage />
  const scope = [
    '报告将另列的指定都市、中核市归回都道府县。保育所等集合；不是所有幼教设施。',
    'Each prefecture includes its separately reported cities. The figures cover childcare services and exclude some kindergarten places.',
  ]
  const note = [
    '容量差额不等于空位；等待人数、使用人数与充足率是不同指标。',
    'A gap between capacity and enrollment does not guarantee an available place.',
  ]
  if (regionId) {
    const region = report.regions.find((item) => item.id === regionId)
    if (!region) return <NotFoundPage />
    const topic = report.topics.find((item) => item.id === region.topicId)
    const relatedSchools = schools.filter(
      (school) => school.country === 'japan' && school.region === region.id,
    )
    return (
      <article className="country-topic-content research-page national-data-workspace">
        <JapanDataHeader />
        <Link
          className="research-back"
          state={{ directorySearch: state?.directorySearch }}
          to={
            state?.dataReturn ||
            state?.libraryReturn ||
            '/japan/regions' + (params.size ? '?' + params : '')
          }
        >
          ←{' '}
          {state?.libraryReturn
            ? pair('返回研究目录', 'Back to research library')
            : pair('返回地区表', 'Back to regional data')}
        </Link>
        <header>
          <span className="eyebrow">
            {pair('日本 · 地区统计', 'JAPAN · REGIONAL STATISTICS')}
          </span>
          <h2>
            {pair(prefectureNameInChinese(region.name[0]), region.name[1])}
          </h2>
          <p>
            {pair(...regionalGroups[region.group])} · {region.asOf} ·{' '}
            {pair('暂定统计', 'Provisional statistics')}
          </p>
          <p>{pair(...scope)}</p>
        </header>
        <dl className="research-metrics">
          {Object.entries(region.metrics).map(([key, value]) => (
            <div key={key}>
              <dt>
                {pair(
                  ...(metricNames[key] || [
                    '名额与在园人数之差',
                    'Capacity minus enrollment',
                  ]),
                )}
                {key === 'previousWaiting'
                  ? ' (2025-04-01)'
                  : key === 'waitingChange'
                    ? ' (2025–2026)'
                    : ''}
                {['capacity', 'capacityDifference'].includes(key)
                  ? pair(' · 名额', ' · places')
                  : key === 'utilisation'
                    ? ' · %'
                    : key === 'facilities'
                      ? pair(' · 所', ' · sites')
                      : pair(' · 儿童', ' · children')}
              </dt>
              <dd>{format(value)}</dd>
            </div>
          ))}
        </dl>
        <p className="research-small">
          {pair(
            '充足率和容量差额由报告计算。本年数据截至2026年4月1日，上年等待人数截至2025年4月1日，年度变化比较这两个日期。',
            'The share of places used is enrollment divided by capacity. The change in the waiting list compares 1 April 2025 with 1 April 2026.',
          )}{' '}
          <ResearchSourceLinks ids={['J01']} />
        </p>
        <div className="research-chart-grid">
          <ResearchChart
            title={['定员与实际利用', 'Capacity and actual usage']}
            rows={[
              { label: ['定员', 'Capacity'], value: region.metrics.capacity },
              {
                label: ['利用儿童', 'Children using services'],
                value: region.metrics.children,
              },
            ]}
            unit={['名额、儿童', 'Places, children']}
            period={region.asOf}
            scope={scope}
            sources={['J01']}
            provisional
            note={note}
          />
          <ResearchChart
            title={[
              '官方等待儿童：两个年度',
              'How many children were waiting?',
            ]}
            rows={[
              {
                label: '2025-04-01',
                year: 2025,
                value: region.metrics.previousWaiting,
              },
              {
                label: '2026-04-01',
                year: 2026,
                value: region.metrics.waiting,
              },
            ]}
            unit={['儿童', 'Children']}
            period="2025-04-01 / 2026-04-01"
            scope={[
              '同一定义的等待指标；不据此推算其他上年数据。',
              'Both April counts use the same waiting list definition.',
            ]}
            sources={['J01']}
            provisional
          />
        </div>
        <h2>{pair('地区说明与适用范围', 'Regional context and scope')}</h2>
        <OriginalLanguageNotice />
        <ResearchBlocks
          blocks={topic.blocks.filter((block) => block.type !== 'table')}
        />
        <section className="research-editorial">
          <h2>
            {pair('本地区的目录样本', 'Schools to visit in this prefecture')}
          </h2>
          {relatedSchools.length ? (
            relatedSchools.map((school) => (
              <p key={school.id}>
                <Link to={'/japan/centres/' + school.id}>
                  {pair(...school.name)} →
                </Link>
              </p>
            ))
          ) : (
            <p>
              {pair(
                '当前学校目录尚未收录本地区样本。这不是地区园所数量。',
                'We haven’t profiled a school in this prefecture yet.',
              )}
            </p>
          )}
        </section>
        <section className="research-gaps">
          <h2>{pair('仍需补充的资料', 'Further research needed')}</h2>
          <ul>
            <li>
              {pair(
                '市区町村与年龄分组的实际供需。',
                'Municipality-level and age-specific provision and demand.',
              )}
            </li>
            <li>
              {pair(
                '当前地方费用、资格和申请流程。',
                'Current local fees, eligibility and application procedures.',
              )}
            </li>
            <li>
              {pair(
                '具体园所的人员、开放时间与监管记录。',
                'Individual-centre staffing, opening hours and oversight records.',
              )}
            </li>
          </ul>
        </section>
        <ResearchSources ids={topic.sourceIds} />
      </article>
    )
  }

  const panel = (
    <RegionalComparison
      records={prefectures}
      groups={regionalGroups}
      metrics={metrics}
    >
      <div className="data-citations">
        <div>
          <h3>{pair('参考资料', 'References')}</h3>
          {report.sources.J01.urls.map((url, i) => (
            <a key={url} href={url} rel="noreferrer" target="_blank">
              {pair('儿童家庭厅', 'Children and Families Agency')} ·{' '}
              {i === 0 ? '2026' : '2025'} ↗
            </a>
          ))}
        </div>
        <Link to="/japan/research?volume=8" state={state}>
          {pair('浏览都道府县档案', 'Browse prefecture profiles')} →
        </Link>
      </div>
      <details className="data-method">
        <summary>
          {pair('地区数据如何汇总？', 'How were prefecture totals calculated?')}
        </summary>
        <p>{pair(...scope)}</p>
        <ResearchBlocks
          blocks={
            report.topics.find((topic) => topic.id === 'volume-8-s1').blocks
          }
        />
        <ResearchSources ids={['J01']} />
      </details>
    </RegionalComparison>
  )
  return embedded ? (
    panel
  ) : (
    <div className="country-topic-content research-page national-data-workspace">
      <JapanDataHeader />
      {panel}
    </div>
  )
}
