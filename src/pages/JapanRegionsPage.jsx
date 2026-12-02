import { Link, useParams, useSearchParams } from 'react-router'
import { japanResearchReport as report } from '../data/japanResearchReport'
import {
  regionMetricLabels,
  regionalGroups,
} from '../data/japanResearchPresentation'
import { schools } from '../data/schools'
import useLanguage from '../hooks/useLanguage'
import NationalDataHeader from '../components/research/NationalDataHeader'
import DetailModalCard from '../components/common/DetailModalCard'
import ResearchChart from '../components/research/ResearchChart'
import {
  ResearchBlocks,
  ResearchSources,
  ResearchSourceLinks,
  OriginalLanguageNotice,
} from '../components/research/ResearchContent'
import NotFoundPage from './NotFoundPage'
import SearchInput from '../components/common/SearchInput'
import { searchTerms } from '../data/search'
import { prefectureNameInChinese, prefectureSearch } from '../data/prefectureNames'

const format = (value) =>
  value === null
    ? '—'
    : value.toLocaleString('en-US', { maximumFractionDigits: 2 })
const pageSize = 10

export default function JapanRegionsPage() {
  const { regionId, countrySlug } = useParams()
  const { pair, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const terms = searchTerms(query)
  const matchesPrefecture = prefectureSearch(report.regions.map(({ name }) => name), terms)
  const group = params.get('group') || 'all'
  const sort = [
    'capacity',
    'children',
    'waiting',
    'utilisation',
    'waitingChange',
  ].includes(params.get('sort'))
    ? params.get('sort')
    : 'capacity'
  const regions = report.regions
    .filter(
      (region) =>
        (group === 'all' ||
          !regionalGroups[Number(group)] ||
          String(region.group) === group) &&
        matchesPrefecture(region.name),
    )
    .sort((a, b) => b.metrics[sort] - a.metrics[sort])
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (key !== 'page') next.delete('page')
    if (!value || (key !== 'q' && value === 'all')) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }
  const pageCount = Math.max(1, Math.ceil(regions.length / pageSize))
  const requestedPage = Number(params.get('page'))
  const page = Number.isInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1
  const pageStart = (page - 1) * pageSize
  if (countrySlug !== 'japan') return <NotFoundPage />
  const scope = [
    '报告将另列的指定都市、中核市归回都道府县。保育所等集合；不是所有幼教设施。',
    'The report adds separately listed designated/core cities back to their prefectures. Defined childcare services, not all early-education facilities.',
  ]
  const note = [
    '容量差额不等于空位；等待人数、使用人数与充足率是不同指标。',
    'Capacity differences are not vacancies. Waiting counts, usage and utilisation are distinct measures.',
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
        <NationalDataHeader />
        <Link
          className="research-back"
          to={'/japan/regions' + (params.size ? '?' + params : '')}
        >
          ← {pair('返回地区表', 'Back to regional data')}
        </Link>
        <header>
          <span className="eyebrow">{pair('日本 · 地区统计', 'JAPAN · REGIONAL STATISTICS')}</span>
          <h2>{pair(prefectureNameInChinese(region.name[0]), region.name[1])}</h2>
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
                {pair(...regionMetricLabels[key])}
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
            'Utilisation and capacity differences are calculated by the report. Current figures are as of 1 April 2026; previous waiting counts are as of 1 April 2025, and change compares those dates.',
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
              'Official waiting children across two years',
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
              'Comparable waiting-child series; other previous-year measures are not inferred.',
            ]}
            sources={['J01']}
            line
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
            {pair('本地区的目录样本', 'Directory samples in this prefecture')}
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
                'No school samples from this prefecture are collected in the current directory. This does not describe the prefecture’s school count.',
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
  const unit =
    sort === 'utilisation'
      ? ['%', '%']
      : sort === 'capacity'
        ? ['名额', 'Places']
        : ['儿童', 'Children']
  return (
    <div className="country-topic-content research-page national-data-workspace">
      <NationalDataHeader />
      <h2>{pair('比较各都道府县', 'Compare Japan’s prefectures')}</h2>
      <p className="research-small">{pair('2026年4月1日 · 暂定数据', '1 April 2026 · Provisional data')} · <ResearchSourceLinks ids={['J01']} /></p>
      <div className="research-filters">
        <label>
          {pair('搜索都道府县', 'Search prefectures')}
          <SearchInput
            type="search"
            value={query}
            onValueChange={(value) => update('q', value)}
          />
        </label>
        <label>
          {pair('地理分组', 'Geographic group')}
          <select
            value={
              group === 'all' || regionalGroups[Number(group)] ? group : 'all'
            }
            onChange={(event) => update('group', event.target.value)}
          >
            <option value="all">{text('全部地区', 'All regions')}</option>
            {regionalGroups.map(([zh, en], index) => (
              <option value={index} key={en}>
                {text(zh, en)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {pair('排序与图表指标', 'Sort and chart measure')}
          <select
            value={sort}
            onChange={(event) => update('sort', event.target.value)}
          >
            {[
              'capacity',
              'children',
              'waiting',
              'utilisation',
              'waitingChange',
            ].map((key) => (
              <option key={key} value={key}>
                {text(...regionMetricLabels[key])}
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
          `显示${regions.length} / 47个地区`,
          `${regions.length} of 47 prefectures`,
        )}
      </p>
      {regions.length > 0 && (
        <ResearchChart
          title={[
            '当前筛选中数值较高的地区（最多10个）',
            'Highest values in the current selection (up to 10)',
          ]}
          rows={regions.slice(0, 10).map((region) => ({
            label: [prefectureNameInChinese(region.name[0]), region.name[1]],
            value: region.metrics[sort],
          }))}
          unit={unit}
          period="2026-04-01"
          scope={[
            regionMetricLabels[sort][0] + '；' + scope[0],
            regionMetricLabels[sort][1] + '; ' + scope[1],
          ]}
          sources={['J01']}
          provisional
          note={note}
        />
      )}
      <div className="regional-data-table-card">
        <div
          className="research-table-scroll"
          role="region"
          tabIndex={0}
          aria-label={text('都道府县统计表', 'Prefecture statistics')}
        >
          <table className="research-region-table">
            <caption>
              {pair(
                '47都道府县保育供给 · 2026年4月1日 · 暂定；单位见列标题。',
                'Childcare provision in 47 prefectures · 1 April 2026 · provisional; units follow column headings.',
              )}
            </caption>
            <thead>
              <tr>
                <th scope="col">{pair('地区', 'Prefecture')}</th>
                {[
                  'facilities',
                  'capacity',
                  'children',
                  'utilisation',
                  'waiting',
                  'previousWaiting',
                  'waitingChange',
                ].map((key) => (
                  <th scope="col" key={key}>
                    {pair(...regionMetricLabels[key])}
                    {key === 'previousWaiting'
                      ? ' (2025-04-01)'
                      : key === 'waitingChange'
                        ? ' (2025–2026)'
                        : ''}
                    <small>
                      {key === 'utilisation'
                        ? '%'
                        : key === 'facilities'
                          ? pair('所', 'sites')
                          : key === 'capacity'
                            ? pair('名额', 'places')
                            : pair('儿童', 'children')}
                    </small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regions.slice(pageStart, pageStart + pageSize).map((region) => (
                <tr key={region.id}>
                  <th scope="row">
                    <Link
                      to={
                        '/japan/regions/' +
                        region.id +
                        (params.size ? '?' + params : '')
                      }
                    >
                      {pair(prefectureNameInChinese(region.name[0]), region.name[1])} ↗
                    </Link>
                  </th>
                  {[
                    'facilities',
                    'capacity',
                    'children',
                    'utilisation',
                    'waiting',
                    'previousWaiting',
                    'waitingChange',
                  ].map((key) => (
                    <td key={key}>{format(region.metrics[key])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pageCount > 1 && (
          <div className="national-data-pagination" aria-label={text('地区表分页', 'Prefecture table pages')} role="group">
            <button type="button" disabled={page === 1} onClick={() => update('page', page === 2 ? '' : String(page - 1))}>
              {pair('上一页', 'Previous')}
            </button>
            <span role="status">{pair(`第 ${page} 页，共 ${pageCount} 页`, `Page ${page} of ${pageCount}`)}</span>
            <button type="button" disabled={page === pageCount} onClick={() => update('page', String(page + 1))}>
              {pair('下一页', 'Next')}
            </button>
          </div>
        )}
        {!regions.length && (
          <p>{pair('没有符合条件的地区。', 'No matching prefectures.')}</p>
        )}
      </div>
      <p className="research-small">
        {pair(
          '充足率为利用儿童÷定员，由报告计算；三重划入近畿。',
          'Utilisation is calculated by the report as children using services divided by capacity. Mie is grouped with Kinki.',
        )}
      </p>
      <div className="national-data-resources">
        <DetailModalCard
          eyebrow={pair('研究资料', 'RESEARCH MATERIALS')}
          title={pair('方法与数据来源', 'Method and data sources')}
          summary={pair('了解地区数字如何汇总，以及比较时需要注意什么。', 'See how prefecture totals were assembled and what to consider when comparing them.')}
          modalClassName="detail-modal-wide"
        >
          <p>{pair(...scope)}</p>
          <ResearchBlocks blocks={report.topics.find((topic) => topic.id === 'volume-8-s1').blocks} />
          <ResearchSources ids={['J01']} />
        </DetailModalCard>
      </div>
    </div>
  )
}
