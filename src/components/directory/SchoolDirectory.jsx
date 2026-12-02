import { useSearchParams } from 'react-router'
import CustomSelect from '../common/CustomSelect'
import SearchInput from '../common/SearchInput'
import { filterSchools, schools } from '../../data/schools'
import useLanguage from '../../hooks/useLanguage'
import SchoolCard from './SchoolCard'
import { MissingDataPanel } from '../common/MissingData'
export default function SchoolDirectory({ country }) {
  const { pair, english, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const records = schools.filter((s) => s.country === country.slug)
  const filters = {
    query: params.get('q') || '',
    region: params.get('region') || 'all',
    approach: params.get('approach') || 'all',
  }
  const results = filterSchools(records, filters)
  const regions = [
    ...new Map(
      records
        .filter((s) => s.region && s.location?.some(Boolean))
        .map((s) => [s.region, s.location]),
    ).entries(),
  ]
  const approaches = [
    ...new Map(
      records
        .filter((s) => s.approach && s.approachLabel?.some(Boolean))
        .map((s) => [s.approach, s.approachLabel]),
    ).entries(),
  ]
  const update = (key, value) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (!value || (key !== 'q' && value === 'all')) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true },
    )
  return (
    <section className="directory-section" id="directory">
      <div className="section-heading country-tab-heading">
        <div>
          <span className="eyebrow">EXPLORE THE SCHOOLS</span>
          <h2>{pair('园所目录', 'School directory')}</h2>
        </div>
        <span className="directory-count">
          {pair(
            results.length + ' / ' + records.length + ' 所样本园所',
            results.length + ' of ' + records.length + ' sample schools',
          )}
        </span>
      </div>
      <div className="directory-toolbar">
        <label className="directory-search">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">{pair('搜索园所', 'Search schools')}</span>
          <SearchInput
            aria-label={english ? 'Search schools' : '搜索园所'}
            placeholder={
              english
                ? 'Name, location or approach…'
                : '搜索名称、地区或教育理念…'
            }
            value={filters.query}
            onValueChange={(value) => update('q', value)}
          />
        </label>
        <CustomSelect
          label={pair('地区', 'Region')}
          value={filters.region}
          placeholder={text('全部地区', 'All regions')}
          options={[
            ['all', text('全部地区', 'All regions')],
            ...regions.map(([id, label]) => [id, text(...label)]),
          ]}
          onChange={(value) => update('region', value)}
        />
        <CustomSelect
          label={pair('教育理念', 'Approach')}
          value={filters.approach}
          placeholder={text('全部理念', 'All approaches')}
          options={[
            ['all', text('全部理念', 'All approaches')],
            ...approaches.map(([id, label]) => [id, text(...label)]),
          ]}
          onChange={(value) => update('approach', value)}
        />
        <button className="directory-reset" onClick={() => setParams({})}>
          {pair('重置', 'Reset')} ↺
        </button>
      </div>
      <div className="school-grid" aria-live="polite">
        {results.map((school, index) => (
          <SchoolCard key={school.id} school={school} position={index + 1} />
        ))}
      </div>
      {!records.length ? (
        <MissingDataPanel title={['园所目录', 'School directory']} />
      ) : (
        !results.length && (
          <div className="empty-state">
            {pair(
              '暂无匹配园所，请调整搜索或筛选。',
              'No matching schools. Adjust the search or filters.',
            )}
            <button onClick={() => setParams({})}>
              {pair('显示全部样本', 'Show all samples')}
            </button>
          </div>
        )
      )}
      <p className="directory-disclaimer">
        {pair(
          '这是原型样本目录，并非全国完整名录或推荐排名。园所自述与独立评价分别标示，缺失信息不作估算。',
          'This sample directory is not a national census or ranking. School statements are identified separately from independent evaluation; missing information is not estimated.',
        )}
      </p>
    </section>
  )
}
