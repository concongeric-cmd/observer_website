import { use } from 'react'
import useLanguage from '../../hooks/useLanguage'
import { loadUSIndustryVolume } from '../../data/usIndustryReport'
import {
  industryFiguresFromStateText,
  usIndustryFigureSeries,
} from '../../data/usIndustryFigures'

const palette = ['#285d48', '#a66e29', '#637e9a']
const stateFigures = new Set([
  'chart-24_quality_access',
  'chart-28_enrollmentchange',
  'chart-30_headstart',
])
let stateSeriesPromise

function formatValue(value, series, column) {
  const amount = value.toLocaleString('en-US', { maximumFractionDigits: 6 })
  return (
    (series.approximate?.includes(column) ? '≈' : '') +
    amount +
    (series.percent ? '%' : '')
  )
}

function PlotTable({ series, title }) {
  const { pair } = useLanguage()
  return (
    <details className="us-plot-table">
      <summary>{pair('查看英文数据表', 'View English data table')}</summary>
      <div
        className="research-table-scroll us-industry-table"
        role="region"
        aria-label={title}
        tabIndex={0}
      >
        <table lang="en">
          <caption>{title}</caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              {series.columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {series.rows.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {values.map((value, column) => (
                  <td key={column}>{formatValue(value, series, column)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}

function BarPlot({ series }) {
  const range = series.rows.flatMap(([, ...values]) =>
    series.stacked ? [values.reduce((a, b) => a + b, 0)] : values,
  )
  const max = Math.max(1, ...range)
  const min = Math.min(0, ...range)
  const span = max - min
  const zero = (-min / span) * 100
  return (
    <div lang="en">
      {series.columns.length > 1 && (
        <ul className="us-plot-legend">
          {series.columns.map((column, i) => (
            <li key={column}>
              <span style={{ background: palette[i] }} aria-hidden="true" />
              {column}
            </li>
          ))}
        </ul>
      )}
      <ul className="us-plot-bars">
        {series.rows.map(([label, ...values]) => (
          <li key={label}>
            <span>{label}</span>
            <div>
              {series.stacked ? (
                <>
                  <div className="us-plot-stacked" aria-hidden="true">
                    {values.map((value, i) => (
                      <i
                        key={i}
                        style={{
                          width: `${(value / max) * 100}%`,
                          background: palette[i],
                        }}
                      />
                    ))}
                  </div>
                  <span className="us-plot-stacked-values">
                    {values.map((value, i) => (
                      <span key={i} style={{ color: palette[i] }}>
                        {series.columns[i]} {formatValue(value, series, i)}
                      </span>
                    ))}
                  </span>
                </>
              ) : (
                values.map((value, i) => (
                  <div className="us-plot-bar-pair" key={i}>
                    <div
                      className="research-bar-track"
                      aria-hidden="true"
                      style={{ '--zero': `${zero}%` }}
                    >
                      <i
                        style={{
                          left: `${value < 0 ? zero + (value / span) * 100 : zero}%`,
                          width: `${(Math.abs(value) / span) * 100}%`,
                          background: palette[i],
                        }}
                      />
                    </div>
                    <strong>
                      <span className="sr-only">{series.columns[i]} </span>
                      {formatValue(value, series, i)}
                    </strong>
                  </div>
                ))
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PointPlot({ series, title }) {
  const isScatter = series.kind === 'scatter'
  const points = series.rows.map(([label, ...values], index) =>
    isScatter
      ? { label, x: values[0], y: values[1] }
      : { label, x: index, y: values[0] },
  )
  const xMax = series.xMax || Math.max(1, ...points.map(({ x }) => x))
  const yMin = isScatter ? 0 : Math.floor(Math.min(...points.map(({ y }) => y)))
  const yMax =
    series.yMax || Math.ceil(Math.max(yMin + 1, ...points.map(({ y }) => y)))
  const x = (value) => 76 + (value / xMax) * 480
  const y = (value) => 202 - ((value - yMin) / (yMax - yMin)) * 166
  const tickFormat = (value) =>
    value.toLocaleString('en-US', { maximumFractionDigits: 1 })
  return (
    <svg
      viewBox="0 0 590 264"
      className="us-plot-svg"
      role="img"
      aria-label={title}
      lang="en"
    >
      <title>{title}</title>
      {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
        const yTick = yMin + fraction * (yMax - yMin)
        const xTick = fraction * xMax
        return (
          <g key={fraction}>
            <line
              x1="76"
              x2="556"
              y1={y(yTick)}
              y2={y(yTick)}
              stroke="#dce1d6"
            />
            <text x="68" y={y(yTick) + 4} textAnchor="end">
              {tickFormat(yTick)}
            </text>
            {isScatter && (
              <text x={x(xTick)} y="222" textAnchor="middle">
                {tickFormat(xTick)}
              </text>
            )}
          </g>
        )
      })}
      {!isScatter && (
        <polyline
          points={points.map((p) => `${x(p.x)},${y(p.y)}`).join(' ')}
          fill="none"
          stroke={palette[0]}
          strokeWidth="3"
        />
      )}
      {points.map((point) => (
        <g key={point.label}>
          <circle
            cx={x(point.x)}
            cy={y(point.y)}
            r={isScatter ? 4 : 5}
            fill={palette[0]}
            opacity={isScatter ? 0.68 : 1}
          >
            <title>
              {isScatter
                ? `${point.label}: ${tickFormat(point.x)}, ${tickFormat(point.y)}`
                : `${point.label}: ${formatValue(point.y, series, 0)}`}
            </title>
          </circle>
          {!isScatter && (
            <text x={x(point.x)} y="222" textAnchor="middle">
              {point.label}
            </text>
          )}
        </g>
      ))}
      <text x="77" y="20">
        {series.columns[isScatter ? 1 : 0]}
      </text>
      {isScatter && (
        <text x="316" y="248" textAnchor="middle">
          {series.columns[0]}
        </text>
      )}
    </svg>
  )
}

function IntervalPlot({ series }) {
  const max = Math.max(...series.rows.map(([, , , upper]) => upper))
  return (
    <ul className="us-plot-bars us-plot-interval" lang="en">
      {series.rows.map(([label, estimate, lower, upper]) => (
        <li key={label}>
          <span>{label}</span>
          <div>
            <div className="research-bar-track" aria-hidden="true">
              <i
                style={{
                  left: `${(lower / max) * 100}%`,
                  width: `${((upper - lower) / max) * 100}%`,
                }}
              />
              <b style={{ left: `${(estimate / max) * 100}%` }} />
            </div>
            <span className="us-plot-stacked-values">
              <strong>{formatValue(estimate, series, 0)} centers</strong>
              <span>
                Approx. 95% interval {formatValue(lower, series, 1)}–
                {formatValue(upper, series, 2)}
              </span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}

function EnglishPlot({ series, title }) {
  return (
    <div className="us-industry-plot">
      {series.kind === 'bars' ? (
        <BarPlot series={series} />
      ) : series.kind === 'interval' ? (
        <IntervalPlot series={series} />
      ) : (
        <PointPlot series={series} title={title} />
      )}
      {series.note && (
        <p className="research-small" lang="en">
          {series.note}{' '}
          {series.source && <a className="us-industry-link" href={series.source} target="_blank" rel="noreferrer">ALFRED ↗</a>}
        </p>
      )}
      <PlotTable series={series} title={title} />
    </div>
  )
}

function StateTextPlot({ id, title }) {
  stateSeriesPromise ||= loadUSIndustryVolume(7).then(
    industryFiguresFromStateText,
  )
  const series = use(stateSeriesPromise)[id]
  return <EnglishPlot series={series} title={title} />
}

export default function USIndustryPlot({ id, title }) {
  if (stateFigures.has(id)) return <StateTextPlot id={id} title={title} />
  const series = usIndustryFigureSeries[id]
  return series ? <EnglishPlot series={series} title={title} /> : null
}
