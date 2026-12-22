import { useLocation, useSearchParams } from 'react-router'
import SearchInput from '../common/SearchInput'
import { matchesSearch, searchTerms } from '../../data/search'
import useLanguage from '../../hooks/useLanguage'
const domainGroups = [
  ['all', '所有网站', 'All websites'],
  ['gov', '政府网站（.gov）', 'Government (.gov)'],
  ['edu', '高校网站（.edu）', 'Education (.edu)'],
  ['org', '组织网站（.org）', 'Organizations (.org)'],
  ['other', '其他网站', 'Other domains'],
]
function domainOf(url) {
  return new URL(url).hostname.replace(/^www\./, '')
}
const japanDomains = [
  domainGroups[0],
  ['gov', '日本政府（.go.jp）', 'Government (.go.jp)'],
  ['edu', '高校（.ac.jp）', 'Education (.ac.jp)'],
  ['local', '地方政府', 'Local government'],
  domainGroups[4],
]
export default function SourceIndex({ sources, japan = false }) {
  const domains = japan ? japanDomains : domainGroups
  const sourceEntries = Object.entries(sources)
  const { pair, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const q = params.get('source') || ''
  const group =
    domains.find(([id]) => params.get('domain') === id)?.[0] || 'all'
  function update(key, value) {
    const next = new URLSearchParams(params)
    if (!key) {
      next.delete('source')
      next.delete('domain')
    } else if (!value || (value === 'all' && key === 'domain')) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, state })
  }
  const terms = searchTerms(q)
  const matches = sourceEntries.filter(([id, item]) => {
    const host = domainOf(item.urls[0])
    const extension = host.split('.').pop()
    const category = japan
      ? host.endsWith('.go.jp')
        ? 'gov'
        : host.endsWith('.ac.jp')
          ? 'edu'
          : host.endsWith('.lg.jp') || host.startsWith('city.')
            ? 'local'
            : 'other'
      : ['gov', 'edu', 'org'].includes(extension)
        ? extension
        : 'other'
    return (
      (group === 'all' || category === group) &&
      matchesSearch(
        [
          id,
          ...(japan
            ? [item.titleZh, item.titleEn, item.noteZh, item.noteEn]
            : [item.title, item.note]),
          ...item.urls,
        ],
        terms,
      )
    )
  })
  return (
    <div className="source-index">
      <div className="research-filters">
        <label>
          {pair('搜索来源', 'Search sources')}
          <SearchInput
            type="search"
            placeholder={text(
              '标题、机构或网址',
              'Title, publisher or website',
            )}
            value={q}
            onValueChange={(v) => update('source', v)}
          />
        </label>
        <label>
          {pair('主链接域名', 'Primary website')}
          <select
            value={group}
            onChange={(e) => update('domain', e.target.value)}
          >
            {domains.map(([id, zh, en]) => (
              <option key={id} value={id}>
                {text(zh, en)}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => update()}>
          {pair('重置', 'Reset')}
        </button>
      </div>
      <p role="status">
        {pair(
          '共 ' +
            sourceEntries.length +
            ' 条来源，显示 ' +
            matches.length +
            ' 条',
          matches.length + ' of ' + sourceEntries.length + ' references',
        )}
      </p>
      {!matches.length && (
        <p>
          {pair(
            '请换一个关键词或清除筛选条件。',
            'Try a different name or reset the filters.',
          )}
        </p>
      )}
      <ol className="source-results">
        {matches.map(([id, source]) => (
          <li key={id} id={'research-source-' + id}>
            <span className="source-number">{id}</span>
            <div>
              <strong>
                {japan ? pair(source.titleZh, source.titleEn) : source.title}
              </strong>
              <p>{japan ? pair(source.noteZh, source.noteEn) : source.note}</p>
            </div>
            <div className="source-destinations">
              {source.urls.map((url, i) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  title={url}
                >
                  {domainOf(url)}
                  {source.urls.length > 1 ? ' · ' + (i + 1) : ''} ↗
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
