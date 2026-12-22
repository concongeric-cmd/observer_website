import { Link, useLocation } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import Icon from '../visit/VisitIcon'
import DetailModalCard from '../common/DetailModalCard'
export default function OverviewReading({
  base,
  chapters,
  summaries,
  renderDetails,
  japan = false,
}) {
  const { pair, text } = useLanguage()
  const { state } = useLocation()
  return (
    <section
      className="overview-reading"
      aria-labelledby="overview-reading-title"
    >
      <header className="reading-intro">
        <span className="reading-kicker">
          <Icon name="book" />
          {pair('延伸阅读', 'Further reading')}
        </span>
        <h2 id="overview-reading-title">
          {pair('读懂数据', 'Behind the numbers')}
        </h2>
      </header>
      <ol className="reading-chapters">
        {chapters.map((topic) => {
          const number = topic.volume + '.' + topic.number
          return (
            <li key={topic.id}>
              <DetailModalCard
                mountOnOpen
                className="reading-chapter"
                modalClassName="detail-modal-wide us-tab-evidence-modal"
                eyebrow={pair('第 ' + number + ' 节', 'Chapter ' + number)}
                title={pair(...topic.title)}
                ariaLabel={text(
                  '阅读第 ' + number + ' 节 ' + topic.title[0],
                  'Read chapter ' + number + ' · ' + topic.title[1],
                )}
                preview={
                  <>
                    <span className="reading-number">{number}</span>
                    <span className="reading-copy">
                      <strong>{pair(...topic.title)}</strong>
                      <span>{pair(...summaries[topic.id])}</span>
                    </span>
                    <span className="reading-open">
                      <Icon name="plus" />
                    </span>
                  </>
                }
              >
                {renderDetails(topic)}
              </DetailModalCard>
            </li>
          )
        })}
      </ol>
      <div className="reading-actions">
        <Link to={base + '/research'} state={state}>
          {pair('浏览研究目录', 'Browse research library')}
          <Icon name="right" />
        </Link>
        <Link to={base + '/regions'} state={state}>
          {japan
            ? pair('比较都道府县', 'Compare prefectures')
            : pair('比较各州与华盛顿特区', 'Compare states and DC')}
          <Icon name="right" />
        </Link>
      </div>
    </section>
  )
}
