import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import {
  usCompanyReport as report,
  usCompanyRoles,
} from '../data/usCompanyResearch'
import useLanguage from '../hooks/useLanguage'
import CompanyReportContent, {
  CompanySources,
} from '../components/companies/CompanyReportContent'
import NotFoundPage from './NotFoundPage'
import SearchInput from '../components/common/SearchInput'
import { matchesSearch, searchTerms } from '../data/search'

const directoryPath = '/united-states/companies'

const chapterLabels = {
  1: ['研究范围', 'Who runs centers and who provides services'],
  18: ['企业、品牌与产品关系', 'How companies, brands and products connect'],
  19: ['五条业务链', 'Five ways the industry works'],
  20: ['如何理解规模、利润和质量', 'How to read growth, profit and quality'],
  21: ['数据定义与使用说明', 'Data notes and reporting limits'],
  22: ['发展时间线', 'Company milestones and timeline'],
}

function CompanyRoleTags({ roles }) {
  const { pair } = useLanguage()
  return (
    <div className="company-role-tags">
      {usCompanyRoles
        .filter(([id]) => roles.includes(id))
        .map(([id, zh, en]) => (
          <span key={id}>{pair(zh, en)}</span>
        ))}
    </div>
  )
}

function ReportDate() {
  const { pair } = useLanguage()
  return (
    <p className="company-muted">
      {pair('报告补充核验日期', 'Report verification date')} ·{' '}
      <time dateTime={report.checked}>{report.checked}</time>
    </p>
  )
}

export default function USCompanyDirectoryPage({ researchContent }) {
  const { pair, text } = useLanguage()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const terms = searchTerms(query)
  const role = usCompanyRoles.some(([id]) => id === params.get('role'))
    ? params.get('role')
    : ''
  const comparing = params.get('view') === 'compare'
  const companies = report.companies.filter(
    (company) =>
      (!role || company.roles.includes(role)) &&
      matchesSearch([
        company.name,
        ...company.searchAliases,
        ...company.summary,
        ...usCompanyRoles
          .filter(([id]) => company.roles.includes(id))
          .flatMap(([, zh, en]) => [zh, en]),
        ...company.comparison.map((cell) => cell.text),
      ], terms),
  )
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="country-topic-content company-page company-profiles">
      <header className="section-heading country-tab-heading">
        <div>
          <span className="eyebrow">
            {pair('认识幼教服务背后的企业', 'MEET THE COMPANIES BEHIND CHILDCARE')}
          </span>
          <h2>{pair('企业档案', 'Company Profiles')}</h2>
        </div>
      </header>
      <div
        className="company-view-switch"
        role="group"
        aria-label={text('企业显示方式', 'Company display')}
      >
        <button
          type="button"
          aria-pressed={!comparing}
          onClick={() => update('view', '')}
        >
          {pair('企业目录', 'Directory')}
        </button>
        <button
          type="button"
          aria-pressed={comparing}
          onClick={() => update('view', 'compare')}
        >
          {pair('比较业务', 'Compare roles')}
        </button>
      </div>
      <div className="company-filters">
        <label className="company-search">
          {pair('搜索企业、品牌或服务', 'Search companies, brands or services')}
          <SearchInput
            type="search"
            value={query}
            onValueChange={(value) => update('q', value)}
            placeholder={text('备用托育、课程、Procare…', 'Back-up care, curriculum, Procare…')}
          />
        </label>
        <label>
          {pair('主要业务', 'Main role')}
          <select
            value={role}
            onChange={(event) => update('role', event.target.value)}
          >
            <option value="">{text('全部业务', 'All roles')}</option>
            {usCompanyRoles.map(([id, zh, en]) => (
              <option key={id} value={id}>
                {text(zh, en)}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="company-reset"
          onClick={() =>
            setParams(comparing ? { view: 'compare' } : {}, { replace: true })
          }
        >
          {pair('重置', 'Reset')}
        </button>
      </div>
      <div className="company-results-toolbar">
        <p role="status">
          {pair(
            `显示 ${companies.length} / ${report.companies.length} 家企业`,
            `${companies.length} of ${report.companies.length} companies`,
          )}
        </p>
      </div>
      {!companies.length ? (
        <p className="company-empty">
          {pair('没有符合条件的企业。', 'No matching companies.')}
        </p>
      ) : comparing ? (
        <div className="company-comparison">
          <CompanyReportContent
            blocks={report.comparison.blocks.map((block) =>
              block.type === 'table'
                ? {
                    ...block,
                    title: 'Company roles and available evidence',
                    rows: companies.map((company) => [
                      {
                        ...company.comparison[0],
                        to:
                          directoryPath +
                          '/' +
                          company.id +
                          '?' +
                          params.toString(),
                      },
                      ...company.comparison.slice(1),
                    ]),
                  }
                : block,
            )}
          />
        </div>
      ) : (
        <div className="company-grid">
          {companies.map((company) => (
            <Link
              className="company-directory-card"
              key={company.id}
              to={{
                pathname: directoryPath + '/' + company.id,
                search: params.toString(),
              }}
            >
              <CompanyRoleTags roles={company.roles} />
              <h3 lang="en">{company.name}</h3>
              <p>{pair(...company.summary)}</p>
              <span className="company-card-footer">
                {pair('阅读企业档案', 'Read company profile')} →
              </span>
            </Link>
          ))}
        </div>
      )}
      {researchContent}
      <section className="company-context">
        <h2>{pair('阅读这份报告', 'Reading the report')}</h2>
        <ReportDate />
        <p>
          {pair(
            '所附报告的详细正文及表格为英文。',
            'The detailed report and tables are in English.',
          )}
        </p>
        {report.context.map((section) => (
          <details
            key={section.number}
            id={'us-company-chapter-' + section.number}
          >
            <summary>{pair(...chapterLabels[section.number])}</summary>
            <CompanyReportContent blocks={section.blocks} />
          </details>
        ))}
      </section>
      <CompanySources sources={report.sources} />
    </div>
  )
}

export function USCompanyPage() {
  const { companyId } = useParams()
  const { search } = useLocation()
  const { pair, text } = useLanguage()
  const company = report.companies.find(({ id }) => id === companyId)
  if (!company) return <NotFoundPage />

  return (
    <article className="company-page company-detail">
      <header className="company-detail-header">
        <Link className="company-back" to={directoryPath + search}>
          ← {pair('返回企业目录', 'Back to company directory')}
        </Link>
        <CompanyRoleTags roles={company.roles} />
        <h1 lang="en">{company.name}</h1>
        <p className="company-detail-deck">{pair(...company.summary)}</p>
        <ReportDate />
      </header>
      <div className="company-detail-grid">
        <div className="company-detail-main">
          <section aria-labelledby="us-company-report-heading">
            <h2 id="us-company-report-heading" lang="en">
              {company.title}
            </h2>
            <CompanyReportContent blocks={company.blocks} />
          </section>
          <CompanySources ids={company.sourceIds} sources={report.sources} />
        </div>
        <aside
          className="company-sidebar"
          aria-label={text('企业概况', 'Company essentials')}
        >
          <section>
            <h2>{pair('企业概况', 'Company essentials')}</h2>
            <dl>
              <div>
                <dt>{pair('国家', 'Country')}</dt>
                <dd>{pair('美国', 'United States')}</dd>
              </div>
              <div>
                <dt>{pair('主要收入来源', 'Main revenue sources')}</dt>
                <dd lang="en">{company.comparison[1].text}</dd>
              </div>
              <div>
                <dt>
                  {pair('与园所教学的关系', 'Relationship to on-site teaching')}
                </dt>
                <dd lang="en">{company.comparison[2].text}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h2>{pair('理解数据', 'Reading the figures')}</h2>
            <p lang="en">{company.comparison[4].text}</p>
          </section>
          <Link
            className="company-comparison-link"
            to={directoryPath + '?view=compare'}
          >
            {pair('比较企业角色', 'Compare company roles')} →
          </Link>
        </aside>
      </div>
    </article>
  )
}
