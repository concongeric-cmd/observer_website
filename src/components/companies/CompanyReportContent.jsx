import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import { japanCompanyReport as report } from '../../data/japanCompanyReport'
import { chineseCompanySources } from '../../data/companyBilingual'
import { researchFigureMetadata } from '../../data/japanResearchPresentation'
import { companyChartLabels } from '../../data/companyChartLabels'

export function CompanySources({ ids, sources = report.sources }) {
  const { pair } = useLanguage()
  const sheetRef = useRef(null)

  useEffect(() => {
    const revealCitation = () => {
      const id = window.location.hash.slice(1)
      if (!id.startsWith('company-source-')) return
      const sheet = sheetRef.current
      const source = document.getElementById(id)
      if (!sheet || !source || !sheet.contains(source)) return
      sheet.open = true
      source.scrollIntoView({ block: 'start' })
    }
    revealCitation()
    window.addEventListener('hashchange', revealCitation)
    return () => window.removeEventListener('hashchange', revealCitation)
  }, [])

  return (
    <section className="company-sources" id="company-sources">
      <details className="company-source-sheet" ref={sheetRef}>
        <summary>{pair('来源与证据', 'Sources & evidence')}</summary>
        <div className="company-source-entries">
          {(ids || Object.keys(sources)).map((id) => {
            const source = sources[id]
            if (!source) return null
            return (
              <div
                id={'company-source-' + id}
                key={id}
                className="company-source-entry"
              >
                <h3>
                  {sources === report.sources && chineseCompanySources[id]
                    ? pair(chineseCompanySources[id].titleZh, source.title)
                    : source.title}
                </h3>
                {source.note && <p lang="en">{source.note}</p>}
                <ul>
                  {[
                    ...new Set([
                      ...source.urls,
                      ...(sources === report.sources
                        ? chineseCompanySources[id]?.urls || []
                        : []),
                    ]),
                  ].map((url) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noreferrer">
                        {url}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </details>
    </section>
  )
}

function ReportTable({ block }) {
  const { text } = useLanguage()
  return (
    <div
      className="company-table-scroll company-report-table"
      tabIndex={0}
      role="region"
      aria-label={block.title}
      lang="en"
    >
      <table>
        <caption>{block.title}</caption>
        <thead>
          <tr>
            {block.columns.map((column, index) => (
              <th scope="col" key={index}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) => {
                const Cell = column === 0 ? 'th' : 'td'
                return (
                  <Cell key={column} scope={column === 0 ? 'row' : undefined}>
                    {cell.to ? (
                      <Link to={cell.to}>{cell.text}</Link>
                    ) : (
                      cell.text || (
                        <span
                          aria-label={text(
                            '原表留空',
                            'Blank in source report',
                          )}
                        >
                          —
                        </span>
                      )
                    )}
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ReportFigure({ block }) {
  const { pair } = useLanguage()
  return (
    <figure className="company-chart" id={block.id}>
      <h4 lang="en">{block.title}</h4>
      <p lang="en">{block.reading}</p>
      <details className="company-original-figure">
        <summary>
          {pair('查看原图（中文）', 'Show original chart (Chinese)')}
        </summary>
        <a
          href={
            import.meta.env.BASE_URL + 'images/us-company-report/' + block.file
          }
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={
              import.meta.env.BASE_URL +
              'images/us-company-report/' +
              block.file
            }
            alt={block.title}
            loading="lazy"
          />
        </a>
      </details>
      <figcaption>
        <dl className="research-chart-meta">
          <div>
            <dt>{pair('单位', 'Units')}</dt>
            <dd lang="en">{block.unit}</dd>
          </div>
          <div>
            <dt>{pair('统计期', 'Period')}</dt>
            <dd lang="en">{block.period}</dd>
          </div>
        </dl>
        <span lang="en">{block.text}</span>
      </figcaption>
    </figure>
  )
}

function ReportChart({ block }) {
  const { pair } = useLanguage()
  const meta = researchFigureMetadata[block.id]
  return (
    <figure className="company-chart" id={block.id}>
      <h3>{block.titleZh ? pair(block.titleZh, block.title) : block.title}</h3>
      {block.groups.map((group, index) => {
        const percentage = group.rows.every((row) => row.display.endsWith('%'))
        const positiveMax = percentage
          ? 100
          : Math.max(...group.rows.map((row) => row.value), 1)
        const negativeMax = Math.max(...group.rows.map((row) => -row.value), 0)
        const extent = positiveMax + negativeMax
        const zero = (negativeMax / extent) * 100
        return (
          <div key={index}>
            {group.title && (
              <h4>
                {pair(
                  companyChartLabels[group.title] || group.title,
                  group.title,
                )}
              </h4>
            )}
            <ul className="company-chart-rows">
              {group.rows.map((row) => (
                <li key={row.label}>
                  <span>
                    {pair(
                      companyChartLabels[row.label] || row.label,
                      row.label,
                    )}
                  </span>
                  <div
                    className={
                      'company-bar-track' + (negativeMax ? ' signed' : '')
                    }
                    aria-hidden="true"
                    style={{ '--company-zero': `${zero}%` }}
                  >
                    <i
                      style={{
                        left: `${row.value < 0 ? zero - (Math.abs(row.value) / extent) * 100 : zero}%`,
                        width: `${(Math.abs(row.value) / extent) * 100}%`,
                      }}
                      className={row.value < 0 ? 'negative' : ''}
                    />
                  </div>
                  <strong>{row.display}</strong>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <figcaption>
        <span>
          {block.captionZh
            ? pair(block.captionZh, block.caption)
            : block.caption}
        </span>
        {meta && (
          <dl className="research-chart-meta">
            <div>
              <dt>{pair('单位', 'Units')}</dt>
              <dd>
                {meta[2].includes(' / ')
                  ? pair(...meta[2].split(' / '))
                  : meta[2]}
              </dd>
            </div>
            <div>
              <dt>{pair('统计期', 'Period')}</dt>
              <dd>{meta[3]}</dd>
            </div>
            <div>
              <dt>{pair('范围', 'Scope')}</dt>
              <dd>{pair(meta[4], meta[5])}</dd>
            </div>
          </dl>
        )}
      </figcaption>
      <p className="company-chart-unit">
        {pair(
          '数值的单位、期间与统计范围见上方标题及说明。',
          'Units, reporting periods and scope follow the chart title and notes.',
        )}
      </p>
    </figure>
  )
}

export default function CompanyReportContent({ blocks = [] }) {
  const { pair } = useLanguage()
  return (
    <div className="company-report-text">
      {blocks.map((block, index) =>
        block.type === 'paragraph' ? (
          <p key={index}>
            {block.textZh ? (
              pair(block.textZh, block.text)
            ) : (
              <span lang="en">{block.text}</span>
            )}
          </p>
        ) : block.type === 'chart' ? (
          <ReportChart block={block} key={block.id} />
        ) : block.type === 'heading' ? (
          <h3 lang="en" key={index}>
            {block.text}
          </h3>
        ) : block.type === 'table' ? (
          <ReportTable block={block} key={index} />
        ) : block.type === 'figure' ? (
          <ReportFigure block={block} key={block.id} />
        ) : null,
      )}
    </div>
  )
}
