import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import { researchPath } from '../../data/researchPath'
import { matchesSearch, searchTerms } from '../../data/search'
import Icon from '../visit/VisitIcon'
import SearchInput from '../common/SearchInput'
import {
  prefectureNameInChinese,
  prefectureSearch,
} from '../../data/prefectureNames'

export default function ResearchTopicList({
  topics,
  summaries,
  filterTypes = false,
  getTopicPath = researchPath,
  matchesTopic,
  searchLabel = ['搜索研究主题', 'Search research topics'],
  volumeOptions,
  sectionOptions,
}) {
  const { pair, text } = useLanguage()
  const { state, pathname, search } = useLocation()
  const [params, setParams] = useSearchParams()
  const [limit, setLimit] = useState(24)
  const query = params.get('q') || ''
  const type = params.get('type') || 'all'
  const volume = params.get('volume') || 'all'
  const section = params.get('section') || 'all'
  const types = {
    industry_topic: ['行业主题', 'Industry topic'],
    public_program: ['公共项目', 'Public programme'],
    company: ['企业', 'Company'],
    regional_statistic: ['地区统计', 'Regional statistics'],
  }
  const terms = searchTerms(query)
  const sectionFilter = sectionOptions?.find(([id]) => id === section)
  const matchesPrefecture = prefectureSearch(
    topics.filter((topic) => topic.regionId).map((topic) => topic.title),
    terms,
  )
  const matchesTopicQuery =
    matchesTopic ||
    ((topic) =>
      topic.regionId
        ? matchesPrefecture(topic.title)
        : matchesSearch(topic.title, terms))
  const matching = topics.filter(
    (topic) =>
      matchesTopicQuery(topic, terms) &&
      (!sectionFilter || topic.section === section) &&
      (!filterTypes ||
        type === 'all' ||
        !types[type] ||
        topic.recordType === type),
  )
  const volumes = volumeOptions.map(({ number, title }) => ({
    id: String(number),
    title,
    count: matching.filter((topic) => topic.volume === number).length,
  }))
  const current = volumes.find((v) => v.id === volume)
  const filtered = current
    ? matching.filter((topic) => String(topic.volume) === volume)
    : matching
  const categories =
    sectionOptions || Object.entries(types).map(([id, label]) => [id, ...label])
  const field = sectionOptions ? 'section' : 'type'
  const selected = sectionOptions ? section : type
  function category(topic) {
    if (topic.stateId) return ['州级档案', 'State profile']
    if (topic.regionId) return ['都道府县档案', 'Prefecture profile']
    return (
      sectionOptions?.find(([id]) => id === topic.section)?.slice(1) ||
      types[topic.recordType]
    )
  }
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || (key !== 'q' && value === 'all')) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, state })
    setLimit(24)
  }
  const reset = () => {
    setParams(params.get('view') === 'library' ? { view: 'library' } : {}, {
      state,
      replace: true,
    })
    setLimit(24)
  }
  const allLabel = ['全部卷次', 'All volumes']
  const volumeLabel = ['报告卷次', 'Report volumes']
  const categoryLabel = sectionOptions
    ? ['网站栏目', 'Section']
    : ['资料类型', 'Record type']
  return (
    <div className="library-index">
      <div
        className="library-volumes"
        role="group"
        aria-label={text(...volumeLabel)}
      >
        <div className="library-volumes-heading">
          <Icon name="book" />
          {pair(...volumeLabel)}
        </div>
        {[
          { id: 'all', title: allLabel, count: matching.length },
          ...volumes,
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={(current?.id || 'all') === item.id}
            onClick={() => update('volume', item.id)}
          >
            {item.id === 'all' ? (
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16M4 12h16M4 19h16" />
              </svg>
            ) : (
              <span className="library-id">{item.id.padStart(2, '0')}</span>
            )}
            {pair(...item.title)}
            <span className="library-count">{item.count}</span>
          </button>
        ))}
      </div>
      <div className="library-results">
        <div className="library-filters">
          <label className="library-search">
            <span className="library-sr">{pair(...searchLabel)}</span>
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
            </svg>
            <SearchInput
              type="search"
              value={query}
              placeholder={text(...searchLabel)}
              onValueChange={(value) => update('q', value)}
            />
          </label>
          <label className="library-mobile-volumes">
            <span className="library-sr">{pair(...volumeLabel)}</span>
            <span className="library-volume-label" aria-hidden="true">
              {current
                ? pair('第 ' + current.id + ' 卷', 'Volume ' + current.id)
                : pair(...allLabel)}
              <svg className="i" viewBox="0 0 24 24">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
            <select
              value={current?.id || 'all'}
              onChange={(event) => update('volume', event.target.value)}
            >
              <option value="all">
                {text(...allLabel)} ({matching.length})
              </option>
              {volumes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id} · {text(...item.title)} ({item.count})
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="library-sr">{pair(...categoryLabel)}</span>
            <select
              value={
                categories.some(([id]) => id === selected) ? selected : 'all'
              }
              onChange={(event) => update(field, event.target.value)}
            >
              <option value="all">
                {sectionOptions
                  ? text('全部栏目', 'All sections')
                  : text('全部类型', 'All types')}
              </option>
              {categories.map(([id, zh, en]) => (
                <option key={id} value={id}>
                  {text(zh, en)}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="library-reset" onClick={reset}>
            {pair('重置', 'Reset')}
          </button>
        </div>
        <div className="library-caption">
          <h3>
            {current ? pair(...current.title) : pair('全部主题', 'All topics')}
          </h3>
          <span role="status">
            {pair(
              '共 ' + filtered.length + ' 项',
              filtered.length +
                (filtered.length === 1 ? ' result' : ' results'),
            )}
          </span>
        </div>
        {filtered.length ? (
          <>
            {volumes.map((v) => {
              const rows = filtered
                .slice(0, limit)
                .filter((t) => String(t.volume) === v.id)
              if (!rows.length) return null
              return (
                <section className="library-volume-section" key={v.id}>
                  {!current && (
                    <h4>
                      <span>{pair('第' + v.id + '卷', 'Vol. ' + v.id)}</span>
                      {pair(...v.title)}
                    </h4>
                  )}
                  <ol className="library-entries">
                    {rows.map((topic) => (
                      <li key={topic.id}>
                        <Link
                          to={getTopicPath(topic)}
                          state={{
                            directorySearch: state?.directorySearch,
                            libraryReturn: pathname + search,
                          }}
                        >
                          <span className="library-id">
                            {topic.volume}.{topic.number}
                          </span>
                          <span className="library-title">
                            {pair(
                              topic.regionId
                                ? prefectureNameInChinese(topic.title[0])
                                : topic.title[0],
                              topic.title[1],
                            )}
                            {summaries?.[topic.id] && (
                              <small>{pair(...summaries[topic.id])}</small>
                            )}
                          </span>
                          <span className="library-category">
                            {pair(...category(topic))}
                          </span>
                          <Icon name="right" />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              )
            })}
          </>
        ) : (
          <p className="library-empty">
            {pair(
              '没有匹配的主题。请尝试其他关键词或重置筛选条件。',
              'No topics match. Try another search or reset the filters.',
            )}
          </p>
        )}
        {filtered.length > limit && (
          <button
            type="button"
            className="research-more"
            onClick={() => setLimit((value) => value + 24)}
          >
            {pair('显示更多主题', 'Show more topics')} ({limit} /{' '}
            {filtered.length})
          </button>
        )}
      </div>
    </div>
  )
}
