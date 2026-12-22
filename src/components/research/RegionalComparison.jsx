import { useEffect, useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import SearchInput from '../common/SearchInput'
import { searchTerms } from '../../data/search'
import { prefectureSearch } from '../../data/prefectureNames'

const pageSize = 10
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
function amount(value, format, missing) {
  if (!Number.isFinite(value)) return missing
  return (
    (format === 'USD' ? '$' : format === 'change' && value > 0 ? '+' : '') +
    number.format(value) +
    (format === '%' ? '%' : '')
  )
}

// Use a common zero for signed changes, including pages of only declines.
function Measure({ value, range, format }) {
  const { pair } = useLanguage()
  const [min, max] = range
  const scale = 100 / (max - min || 1)
  return (
    <span className="measure-cell">
      <span
        className="measure-track"
        aria-hidden="true"
        style={{ '--origin': -min * scale + '%' }}
      >
        {Number.isFinite(value) && (
          <i
            data-decline={value < 0}
            style={{
              left: (Math.min(value, 0) - min) * scale + '%',
              width: Math.abs(value) * scale + '%',
            }}
          />
        )}
      </span>
      <strong>{amount(value, format, pair('未报告', 'Not reported'))}</strong>
    </span>
  )
}
export default function RegionalComparison({
  records,
  metrics,
  groups,
  matches,
  children,
}) {
  const japan = Boolean(groups)
  const { pair, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const { state, pathname, search } = useLocation()
  const pending = useRef(params)
  useEffect(() => {
    pending.current = params
  }, [params])
  const keys = Object.keys(metrics)
  const field = japan ? 'sort' : 'metric'
  const metric = keys.includes(params.get(field)) ? params.get(field) : keys[0]
  const selected = metrics[metric]
  const compare = params.get('compare') === 'two'
  const table = params.get('display') === 'table'
  const query = params.get('q') || ''
  const terms = searchTerms(query)
  const group = groups?.some((_, i) => String(i) === params.get('group'))
    ? params.get('group')
    : 'all'
  const match = japan
    ? prefectureSearch(
        records.map((r) => r.name),
        terms,
      )
    : null
  const left =
    records.find((r) => r.id === params.get('first')) ||
    records.find((r) => r.id === (japan ? 'tokyo' : 'california'))
  const right =
    records.find((r) => r.id === params.get('second') && r !== left) ||
    records.find(
      (r) => r !== left && r.id === (japan ? 'osaka' : 'colorado'),
    ) ||
    records.find((r) => r !== left)
  const ordered = records
    .filter(
      (r) =>
        (group === 'all' || String(r.group) === group) &&
        (japan ? match(r.name) : matches(r.id, r.name, terms)),
    )
    .sort(
      (a, b) =>
        (b.metrics[metric] ?? -Infinity) - (a.metrics[metric] ?? -Infinity),
    )
  const pages = Math.max(1, Math.ceil(ordered.length / pageSize))
  const page = Math.min(
    pages,
    Math.max(1, parseInt(params.get('page'), 10) || 1),
  )
  const start = (page - 1) * pageSize
  const visible = ordered.slice(start, start + pageSize)
  const duo = [left, right]
  const range = (rows, key) => {
    const values = rows.map((r) => r.metrics[key]).filter(Number.isFinite)
    return [
      Math.min(0, ...values),
      Math.max(metrics[key].format === '%' ? 100 : 0, ...values),
    ]
  }
  const bounds = range(ordered, metric)
  function update(key, value) {
    const next = new URLSearchParams(pending.current)
    if (key !== 'page' && key !== 'display') next.delete('page')
    if (value && !(key === 'group' && value === 'all')) next.set(key, value)
    else next.delete(key)
    if (!key) {
      for (const k of [...next.keys()]) if (k !== 'view') next.delete(k)
    }
    pending.current = next
    setParams(next, { replace: true, state })
  }
  const profileParams = new URLSearchParams(params)
  profileParams.delete('view')
  function profile(r) {
    const path = (japan ? '/japan' : '/united-states') + '/regions/' + r.id
    return (
      <Link
        className="region-profile"
        to={path + (profileParams.size ? '?' + profileParams : '')}
        state={{ ...state, dataReturn: pathname + search }}
      >
        {pair(...r.name)} <span aria-hidden="true">↗</span>
      </Link>
    )
  }
  return (
    <section className="region-explorer">
      <h2>
        {japan
          ? pair('比较日本各都道府县', 'Compare Japan’s prefectures')
          : pair('比较各州与华盛顿特区', 'Compare states and Washington, DC')}
      </h2>
      <p>
        {japan
          ? pair(
              '2026年4月1日暂定数据。选择一个指标查看各地排名，或选择两个都道府县逐项比较。',
              'These provisional figures cover childcare services on 1 April 2026. Choose a measure to rank prefectures or compare two side by side.',
            )
          : pair(
              '州资助的学前教育数据来自2024–2025学年。2025年托育年均报价尚未扣除家庭补贴。',
              'Pre-K figures cover state-funded programs in the 2024–25 school year. Child care prices are annual averages for 2025 before family subsidies.',
            )}
      </p>
      <div
        className="compare-toggle"
        role="group"
        aria-label={text('比较方式', 'Comparison mode')}
      >
        <button aria-pressed={!compare} onClick={() => update('compare', '')}>
          {japan
            ? pair('全部都道府县', 'All prefectures')
            : pair('所有州', 'All states')}
        </button>
        <button aria-pressed={compare} onClick={() => update('compare', 'two')}>
          {japan
            ? pair('两个都道府县对比', 'Compare two prefectures')
            : pair('两州对比', 'Compare two states')}
        </button>
      </div>
      <div className="research-filters">
        {compare ? (
          duo.map((r, i) => (
            <label key={i}>
              {i === 0
                ? pair('第一个地区', 'First location')
                : pair('第二个地区', 'Second location')}
              <select
                value={r.id}
                onChange={(e) => update(i ? 'second' : 'first', e.target.value)}
              >
                {records.map((row) => (
                  <option
                    key={row.id}
                    disabled={row === duo[1 - i]}
                    value={row.id}
                  >
                    {text(...row.name)}
                  </option>
                ))}
              </select>
            </label>
          ))
        ) : (
          <>
            <label>
              {japan
                ? pair('搜索都道府县', 'Search prefectures')
                : pair('搜索州名', 'Search states')}
              <SearchInput
                type="search"
                value={query}
                placeholder={
                  japan
                    ? text('例如东京', 'Try Tokyo')
                    : text('例如加州', 'Try California')
                }
                onValueChange={(value) => update('q', value)}
              />
            </label>
            {japan && (
              <label>
                {pair('地理分组', 'Region')}
                <select
                  value={group}
                  onChange={(e) => update('group', e.target.value)}
                >
                  <option value="all">{text('全部地区', 'All regions')}</option>
                  {groups.map((g, i) => (
                    <option value={i} key={i}>
                      {text(...g)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              {pair('排序指标', 'Rank by')}
              <select
                value={metric}
                onChange={(e) => update(field, e.target.value)}
              >
                {keys.map((k) => (
                  <option value={k} key={k}>
                    {text(...metrics[k].label)}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
        <button onClick={() => update()}>{pair('重置', 'Reset')}</button>
      </div>
      {compare ? (
        <div className="region-pair">
          <div className="duo-heading">
            {pair('指标', 'Measure')}
            {duo.map((r) => (
              <div key={r.id}>{profile(r)}</div>
            ))}
          </div>
          {keys.map((key) => (
            <div key={key} className="duo-row">
              <div>
                {pair(...metrics[key].label)}
                <small>{metrics[key].period}</small>
              </div>
              {duo.map((r) => (
                <Measure
                  key={r.id}
                  value={r.metrics[key]}
                  range={range(duo, key)}
                  format={metrics[key].format}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="region-toolbar">
            <div>
              <h3>{pair(...selected.label)}</h3>
              <span role="status">
                {selected.period} ·{' '}
                {ordered.length
                  ? start +
                    1 +
                    '–' +
                    (start + visible.length) +
                    ' / ' +
                    ordered.length
                  : pair('无结果', '0 results')}
              </span>
            </div>
            <div
              className="region-mode"
              role="group"
              aria-label={text('显示方式', 'Display')}
            >
              <button
                aria-pressed={!table}
                onClick={() => update('display', '')}
              >
                {pair('条形图', 'Chart')}
              </button>
              <button
                aria-pressed={table}
                onClick={() => update('display', 'table')}
              >
                {pair('完整数据表', 'Full table')}
              </button>
            </div>
          </div>
          {!visible.length ? (
            <p>
              {pair(
                '没有匹配的地区，请重置筛选条件。',
                'No matches. Reset the filters or try a different name.',
              )}
            </p>
          ) : table ? (
            <div
              className="region-matrix"
              tabIndex={0}
              role="region"
              aria-label={text('地区统计表', 'Regional statistics')}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      {japan
                        ? pair('都道府县', 'Prefecture')
                        : pair('州或地区', 'State or DC')}
                    </th>
                    {keys.map((k) => (
                      <th
                        scope="col"
                        key={k}
                        aria-sort={metric === k ? 'descending' : undefined}
                      >
                        <button onClick={() => update(field, k)}>
                          {pair(...metrics[k].short)} {metric === k ? '↓' : ''}
                          <small>{metrics[k].period}</small>
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">{profile(r)}</th>
                      {keys.map((k) => (
                        <td key={k} data-current={metric === k}>
                          {amount(
                            r.metrics[k],
                            metrics[k].format,
                            pair('未报告', 'Not reported'),
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ol className="region-rank" start={start + 1}>
              {visible.map((r, i) => (
                <li key={r.id}>
                  <span className="region-position">
                    {String(start + i + 1).padStart(2, '0')}
                  </span>
                  {profile(r)}
                  <Measure
                    range={bounds}
                    value={r.metrics[metric]}
                    format={selected.format}
                  />
                </li>
              ))}
            </ol>
          )}
          {pages > 1 && (
            <div
              className="national-data-pagination"
              role="group"
              aria-label={text('地区表分页', 'Regional data pages')}
            >
              <button
                disabled={page === 1}
                onClick={() => update('page', page - 1)}
              >
                {pair('上一页', 'Previous')}
              </button>
              <span role="status">
                {page} / {pages}
              </span>
              <button
                disabled={page === pages}
                onClick={() => update('page', page + 1)}
              >
                {pair('下一页', 'Next')}
              </button>
            </div>
          )}
        </>
      )}
      <p className="region-note">
        {japan
          ? pair(
              '使用率为在园人数除以核定名额。名额与在园人数之差不能用来判断某个年龄段或某个社区是否有空位。',
              'The share of places used is the number of children enrolled divided by capacity. A gap between the two does not tell you whether a place is available for a particular age or neighborhood.',
            )
          : pair(
              '覆盖率指同龄儿童中参加州资助学前教育的比例。各州采价方法有所不同。“未报告”表示缺少数据。',
              'Participation is the share of children in that age group attending state-funded Pre-K. States collect prices in different ways. “Not reported” means no figure was available.',
            )}
      </p>
      {children}
    </section>
  )
}
