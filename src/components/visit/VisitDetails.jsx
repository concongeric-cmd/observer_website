import { Fragment } from 'react'
import { useVisit } from './VisitContext'
import useLanguage from '../../hooks/useLanguage'
import Icon from './VisitIcon'
import { Kicker, Next, Sources } from './VisitControls'
import { Fees } from './VisitInsights'

export function Facts({ school, open }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <>
      <h3>
        {pair(...school.name)}
        {school.country === 'japan' && (
          <span lang="ja"> · {school.original}</span>
        )}
      </h3>
      <dl>
        {[
          [['园所类型', 'School type'], visit.institutionType],
          [['举办主体', 'Run by'], visit.operator],
          [['地点', 'Location'], visit.address],
          [['年龄', 'Ages'], school.ages],
          [['教学方式', 'Teaching approach'], school.approachLabel],
          [
            ['作息示例', 'Example schedule'],
            visit.session.name.map((name, i) =>
              [name, visit.session.days[i]].join(' · '),
            ),
          ],
        ].map(([label, value]) => (
          <div className="facts" key={label[1]}>
            <dt>{pair(...label)}</dt>
            <dd>{pair(...value)}</dd>
          </div>
        ))}
        <div className="facts">
          <dt>{pair('常规时间', 'Regular hours')}</dt>
          <dd>
            {visit.hours
              .filter((h) => h.kind === 'regular')
              .map((h) => (
                <div key={h.label[1] + h.start + h.end}>
                  {pair(...h.label)} · {pair(...h.days)} · {h.start}–{h.end}
                </div>
              ))}
          </dd>
        </div>
        <div className="facts">
          <dt>{pair('延时托管', 'Extra care')}</dt>
          <dd>
            {visit.hours.some((h) => h.kind === 'extended')
              ? visit.hours
                  .filter((h) => h.kind === 'extended')
                  .map((h) => (
                    <div key={h.label[1] + h.start}>
                      {pair(...h.label)} · {pair(...h.days)} · {h.start}–{h.end}
                    </div>
                  ))
              : pair(...visit.questions.find((q) => q.id === 'care').answer)}
          </dd>
        </div>
        <div className="facts">
          <dt>{pair('查阅日期', 'Last checked')}</dt>
          <dd>{visit.checkedAt}</dd>
        </div>
      </dl>
      <Sources
        ids={[
          ...new Set([
            ...visit.factsSources,
            ...visit.hoursSources,
            ...visit.session.sourceIds,
          ]),
        ]}
      />
      <button className="link smallLink" onClick={() => open('hours')}>
        {pair('查看完整作息与托管安排', 'Full timetable and care options')}
        <Icon name="right" />
      </button>
    </>
  )
}
export function Hours({ withNote = false }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <>
      {['regular', 'extended'].map((kind) => {
        const rows = visit.hours.filter((h) => h.kind === kind)
        return (
          rows.length > 0 && (
            <table className="visit-hours" key={kind}>
              <caption>
                {kind === 'regular'
                  ? pair('常规上课时间', 'Regular school hours')
                  : pair('另选托管', 'Optional care')}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{pair('班级或项目', 'Group or activity')}</th>
                  <th scope="col">{pair('日期或条件', 'When it applies')}</th>
                  <th scope="col">{pair('时间', 'Hours')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((h) => (
                  <tr key={h.label[1] + h.start + h.end}>
                    <th scope="row">{pair(...h.label)}</th>
                    <td>{pair(...h.days)}</td>
                    <td>
                      {h.start}–{h.end}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )
      })}
      {visit.session.lunchDays.length > 0 && (
        <table className="lunch-days">
          <caption>
            {pair('哪几天要带午餐？', 'When do children bring lunch?')}
          </caption>
          <thead>
            <tr>
              <th scope="col">{pair('年龄', 'Age')}</th>
              {[1, 2, 3].map((n) => (
                <th scope="col" key={n}>
                  {pair('第' + n + '学期', 'Term ' + n)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visit.session.lunchDays.map(([age, ...terms]) => (
              <tr key={age[1]}>
                <th scope="row">{pair(...age)}</th>
                {terms.map((days, i) => (
                  <td key={i}>{pair(...days)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="note">{pair(...visit.hoursNote)}</p>
      <p className="note">{pair(...visit.scheduleNote)}</p>
      {withNote && <Sources ids={visit.hoursSources} />}
    </>
  )
}
const topics = {
  admissions: ['入园申请', 'Admissions'],
  size: ['班级人数', 'Class size'],
  staff: ['人员配备', 'Staffing'],
  fees: ['费用', 'Fees'],
  care: ['时间与托管', 'Hours and care'],
  settling: ['入园适应', 'Settling in'],
  family: ['家庭参与', 'Family involvement'],
  research: ['研究参与', 'Research participation'],
}
export function Questions({ open }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <section className="chapter" id="questions">
      <div>
        <Kicker n={4} />
        <h2>{pair('园务问答', 'How the school works')}</h2>
        <p className="brief">{pair(...visit.detailsIntro)}</p>
        <button className="link smallLink" onClick={() => open('sources')}>
          <Icon name="book" />
          {pair('浏览全部来源', 'See all sources')}
          <Icon name="right" />
        </button>
      </div>
      <div id="school-operations">
        {visit.questions.map((q) => (
          <details key={q.id} open={q.id === 'admissions'}>
            <summary>
              <span>
                <span className="question-topic">{pair(...topics[q.id])}</span>
                {pair(...q.title)}
              </span>
              <Icon name="plus" />
            </summary>
            <div className="answer">
              <p>{pair(...q.answer)}</p>
              {q.evidence.map((row) => (
                <div className="evidence" key={row.source}>
                  <b>{pair(...visit.sources[row.source].title)}</b>
                  <p>{pair(...row.text)}</p>
                </div>
              ))}
              {q.context && <p className="note">{pair(...q.context)}</p>}
              {q.id === 'fees' && <Fees />}
              {q.id === 'care' && <Hours />}
              <Sources
                ids={[
                  ...new Set([
                    ...q.sourceIds,
                    ...(q.id === 'care' ? visit.hoursSources : []),
                    ...(q.id === 'fees'
                      ? visit.fees.flatMap((f) => f.sourceIds)
                      : []),
                  ]),
                ]}
              />
            </div>
          </details>
        ))}
        <Next n={5} />
      </div>
    </section>
  )
}
export function Credits() {
  const { visit, visitMedia, photoIndex, review } = useVisit()
  const { pair } = useLanguage()
  return (
    <>
      <p>
        {pair('最近查阅日期', 'Last checked')} · {visit.checkedAt}
      </p>
      <div className="sourceList">
        {Object.values(visit.sources).map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
            {pair(...s.title)}
            <Icon name="out" />
          </a>
        ))}
      </div>
      <h3>{pair('图片与署名', 'Images & credits')}</h3>
      <p className="note">
        {review
          ? pair(
              '本地设计预览使用园方官网照片及注明的示意图。园方照片公开使用前须取得授权。',
              'This local preview uses school photographs for design review. Permission is required before publication.',
            )
          : pair(
              '编辑示意图未按比例绘制。档案照片按页面裁切。',
              'Illustrations are schematic. Where archive photographs are shown, they are cropped to fit.',
            )}
      </p>
      <div className="sourceList">
        {photoIndex.map((id) => {
          const item = visitMedia[id]
          return (
            <Fragment key={id}>
              <a href={item.source} target="_blank" rel="noreferrer">
                <span>
                  {pair(...item.caption)}
                  {item.credit && (
                    <small>
                      {item.originalTitle} · {item.credit}
                    </small>
                  )}
                </span>
                <Icon name="out" />
              </a>
              {item.license && (
                <a href={item.license} target="_blank" rel="noreferrer">
                  CC BY 2.0 <Icon name="out" />
                </a>
              )}
            </Fragment>
          )
        })}
      </div>
      {!review && Object.values(visit.media).some((m) => m.original) && (
        <>
          <h3>{pair('园方原图', 'Original school photographs')}</h3>
          <div className="sourceList">
            {[
              ...new Set(
                Object.values(visit.media)
                  .filter((item) => item.original)
                  .map((item) => item.original),
              ),
            ].map((url) => (
              <a href={url} key={url} target="_blank" rel="noreferrer">
                {pair(
                  ...(Object.values(visit.sources).find((s) => s.url === url)
                    ?.title ||
                    Object.values(visit.media).find((m) => m.original === url)
                      .caption),
                )}
                <Icon name="out" />
              </a>
            ))}
          </div>
        </>
      )}
    </>
  )
}
