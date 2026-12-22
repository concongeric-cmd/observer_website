import useLanguage from '../../hooks/useLanguage'
import { useVisit } from './VisitContext'
import { StopLink, Sources } from './VisitControls'
import Icon from './VisitIcon'

function minutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function TimeBands() {
  const {
    visit: { session },
  } = useVisit()
  const { pair } = useLanguage()
  const start = Math.min(...session.bands.map((row) => minutes(row.start)))
  const end = Math.max(...session.bands.map((row) => minutes(row.end)))
  const width = (value) => (value / (end - start)) * 100 + '%'
  return (
    <div className="timing">
      <div className="session">
        <b>{pair('下方作息示例', 'Day shown below')}</b>
        <strong>
          {session.start}–{session.end}
        </strong>
        <span>{pair(...session.name)}</span>
        <small>{pair(...session.days)}</small>
        <small>{pair(...session.period)}</small>
      </div>
      <div className="schedule-comparison">
        <table className="bands">
          <thead>
            <tr>
              <th scope="col">{pair(...session.focus)}</th>
              <th scope="col">{pair('开始', 'Start')}</th>
              <th className="bar-cell" aria-hidden="true"></th>
              <th scope="col">{pair('结束', 'End')}</th>
            </tr>
          </thead>
          <tbody>
            {session.bands.map((row) => (
              <tr key={row.label[1]}>
                <th scope="row">{pair(...row.label)}</th>
                <td>
                  <time>{row.start}</time>
                </td>
                <td className="bar-cell" aria-hidden="true">
                  <div className="track">
                    <i
                      style={{
                        marginLeft: width(minutes(row.start) - start),
                        width: width(minutes(row.end) - minutes(row.start)),
                      }}
                    />
                  </div>
                </td>
                <td>
                  <time>{row.end}</time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{pair(...session.bandNote)}</p>
        <Sources ids={session.sourceIds} />
      </div>
    </div>
  )
}
export function SceneJump({ id, chooseScene }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  const item = visit.scenes.find((s) => s.id === id)
  if (!item) return null
  return (
    <StopLink
      className="link smallLink"
      to="scenes"
      onClick={() => chooseScene(id)}
    >
      {pair('观察场景 · ' + item.title[0], 'See the scene · ' + item.title[1])}
      <Icon name="right" />
    </StopLink>
  )
}
function amount(value, currency) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}
export function Fees() {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  const currency = visit.fees[0].currency
  const maxima = new Map()
  for (const row of visit.fees) {
    maxima.set(
      row.unit,
      Math.max(
        maxima.get(row.unit) || 0,
        row.value,
        row.comparison?.value || 0,
      ),
    )
  }
  return (
    <>
      <table className="costs">
        <thead>
          <tr>
            <th scope="col">{currency}</th>
            {visit.feeColumns.map((title) => (
              <th scope="col" key={title[1]}>
                {pair(...title)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visit.fees.map((row) => (
            <tr key={row.label[1]}>
              <th scope="row">{pair(...row.label)}</th>
              {[row, row.comparison]
                .slice(0, visit.feeColumns.length)
                .map((cell, j) => (
                  <td key={j}>
                    {cell ? (
                      <>
                        {amount(cell.value, currency)}
                        <div className="cost-bar" aria-hidden="true">
                          <i
                            style={{
                              width:
                                (cell.value / (maxima.get(row.unit) || 1)) *
                                  100 +
                                '%',
                            }}
                          />
                        </div>
                      </>
                    ) : (
                      pair('未列出', 'Not listed')
                    )}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">
        {pair(
          '只比较同一计费方式的金额，例如月费与月费。',
          'Compare bars only for charges billed the same way, such as two monthly fees.',
        )}
      </p>
    </>
  )
}
