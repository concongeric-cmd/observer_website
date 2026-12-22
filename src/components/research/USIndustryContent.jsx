import useLanguage from '../../hooks/useLanguage'
import USIndustryPlot from './USIndustryPlot'
import sources from '../../data/us-industry/sources.json'

function primaryReferences(ids) {
  const byUrl = new Map()
  for (const id of ids) {
    const source = sources[id]
    const url = source?.urls[0]
    if (url && !byUrl.has(url)) byUrl.set(url, source.title)
  }
  return [...byUrl.entries()]
}

function ReferenceLink({ url, title }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" lang="en">
      {title}
    </a>
  )
}

export function USSourceLinks({ ids }) {
  return (
    <span className="research-source-links">
      {primaryReferences(ids).map(([url, title]) => (
        <ReferenceLink key={url} url={url} title={title} />
      ))}
    </span>
  )
}

export function USIndustryReferences({ ids }) {
  const { pair } = useLanguage()
  const references = primaryReferences(ids)
  if (!references.length) return null
  return (
    <section className="detail-modal-references sector-modal-references">
      <h3>{pair('参考资料', 'References')}</h3>
      <ul>
        {references.map(([url, title]) => (
          <li key={url}>
            <ReferenceLink url={url} title={title} />
          </li>
        ))}
      </ul>
    </section>
  )
}

const clarifiedNotes = {
  'chart-01_revenue':
    'These figures cover child day care businesses with paid employees. They exclude unpaid care.',
  'chart-04_center_ci':
    'The survey did not find a statistically significant change in the number of centers between 2019 and 2024.',

  'chart-17_coverage4':
    'Coverage of state-funded Pre-K as defined by NIEER across the states and DC. Other forms of care are outside this measure.',
  'chart-18_coverage3':
    'Coverage of state-funded Pre-K as defined by NIEER across the states and DC. Other forms of care are outside this measure.',
  'chart-19_stateperchild':
    'State funding per child enrolled in the public Pre-K programs covered by NIEER. The denominator follows the Yearbook.',
  'chart-20_centerinfant':
    'Average quoted annual prices for center-based infant care. The comparison excludes jurisdictions with missing quotes.',
  'chart-21_fccinfant':
    'Average quoted annual prices for family child care for infants. The comparison excludes jurisdictions with missing quotes.',
}

const prekLabels = [
  'Age four coverage',
  'Age three coverage',
  'Total enrollment at ages three and four',
  'State funding per child',
  'Total state funding',
  'All reported funding per child',
]

export function USIndustryFigure({ block, state = false, showSources = true }) {
  const { pair } = useLanguage()
  const url = import.meta.env.BASE_URL + 'images/us-industry/' + block.file
  const image = (
    <a href={url} target="_blank" rel="noreferrer" aria-label={block.title}>
      <img
        src={url}
        width={block.width}
        height={block.height}
        alt={block.title}
        loading="lazy"
      />
    </a>
  )
  return (
    <figure className="research-figure us-industry-figure" id={block.id}>
      <h3 lang="en">{block.title}</h3>
      {block.id === 'chart-01_revenue' ? (
        <p>
          {pair(
            '比较各年的托育服务营收，以当年美元计，未扣除通胀影响。',
            'Compare annual child care revenue in billions of dollars, before adjusting for inflation.',
          )}
        </p>
      ) : block.id === 'chart-04_center_ci' ? (
        <p>
          {pair(
            '两个年份的数字均为估计值。区间越宽，估计的不确定性越大。',
            'Each year’s count is an estimate. A wider interval means more uncertainty about the number of centers.',
          )}
        </p>
      ) : (
        block.reading && <p lang="en">{block.reading}</p>
      )}
      {!state && <USIndustryPlot id={block.id} title={block.title} />}
      <details className="us-plot-original">
        <summary>
          {pair('查看中文原图', 'View original Chinese figure')}
        </summary>
        {image}
      </details>
      <figcaption>
        <dl className="research-chart-meta">
          <div>
            <dt>{pair('单位', 'Units')}</dt>
            <dd lang="en">{block.units}</dd>
          </div>
          <div>
            <dt>{pair('统计期', 'Period')}</dt>
            <dd lang="en">{block.period}</dd>
          </div>
        </dl>
        <p lang="en">{clarifiedNotes[block.id] || block.note}</p>
        {showSources && <USSourceLinks ids={block.sources} />}
      </figcaption>
    </figure>
  )
}

function capitalizeLabel(label) {
  return label.replace(/^[a-z]/, (first) => first.toUpperCase())
}

function formatHeading(heading) {
  return capitalizeLabel(
    heading.replace(
      /^(\d+)\.?\s+(.+)$/,
      (_, number, title) => number + '. ' + capitalizeLabel(title),
    ),
  )
}

function IndustryTable({ block, state }) {
  const { pair } = useLanguage()
  const prices = block.columns.length === 2
  const title = state
    ? prices
      ? 'Average quoted child care prices, 2025'
      : 'Public Pre-K coverage and funding, 2024–2025'
    : formatHeading(block.title)
  const columns = state
    ? prices
      ? ['Type of care', 'Average annual price (USD)']
      : ['Indicator', 'Value', 'Definition']
    : block.columns
  return (
    <div
      className="research-table-scroll us-industry-table us-report-table"
      role="region"
      aria-label={title}
      tabIndex={0}
    >
      <table lang="en">
        <caption>{title}</caption>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th scope="col" key={index}>
                {capitalizeLabel(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, index) => (
            <tr key={index}>
              {row.map(([value], column) => {
                const Cell = column === 0 ? 'th' : 'td'
                const label =
                  state && !prices && column === 0 ? prekLabels[index] : value
                return (
                  <Cell key={column} scope={column === 0 ? 'row' : undefined}>
                    {label
                      ? capitalizeLabel(label)
                      : pair('原表留空', 'Blank in source report')}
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

export function USIndustryBlocks({ blocks, state = false }) {
  return (
    <div className="research-prose us-industry-prose">
      {blocks.map((block, index) => {
        if (block.type === 'heading')
          return (
            <h3 key={index} lang="en">
              {formatHeading(block.text)}
            </h3>
          )
        if (block.type === 'paragraph') {
          return (
            <p key={index} lang="en">
              {block.text}
            </p>
          )
        }
        if (block.type === 'figure')
          return (
            <USIndustryFigure
              key={block.id}
              block={block}
              state={state}
              showSources={false}
            />
          )
        if (block.type === 'table')
          return <IndustryTable key={index} block={block} state={state} />
        return null
      })}
    </div>
  )
}
