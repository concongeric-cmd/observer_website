import { useState } from 'react'
import useLanguage from '../../hooks/useLanguage'
import { usIndustryFigureSeries as series } from '../../data/usIndustryFigures'
import './us-provider-overview.css'

const steps = [
  [
    ['在哪里托育？', 'Where does care happen?'],
    [
      '孩子可能在托育中心，也可能在照护者家中接受照护。先看看孩子每天在哪里活动、和哪些年龄段的孩子在一起，以及接送时间是否合适。',
      'A child might spend the day in a center or in a caregiver’s home. Ask which ages share the space and when families can drop off and pick up their children.',
    ],
  ],
  [
    ['孩子能参加哪些项目？', 'Which programs can a child join?'],
    [
      '同一中心可能既有自费名额，也有公共项目名额。咨询州资助的学前班时，先核对年龄和居住地要求。咨询启蒙计划时，可请当地项目人员说明家庭资格和所需材料。',
      'One center may offer both private-pay places and public programs. For state Pre-K, check the age cutoff and where the family must live. For Head Start, ask the local program how it determines eligibility and what documents to bring.',
    ],
  ],
  [
    ['谁负责运营和收费？', 'Who runs the center and who pays?'],
    [
      '政府、非营利机构或企业都可以运营托育中心。即使中心由私人运营，也可能接受公共补助。向园方确认补助适用于哪些时段，以及家庭还需支付多少费用。',
      'A public agency, nonprofit or business can run a center. A privately run center can also accept public subsidies. Ask which hours the funding covers and what the family pays for the rest of the day.',
    ],
  ],
]
const operators = [
  ['独立营利机构', 'Independent for-profit'],
  ['营利连锁或加盟机构', 'For-profit chain or franchise'],
  ['独立非营利机构', 'Independent nonprofit'],
  ['有主办方的非营利机构', 'Sponsored nonprofit'],
  ['独立政府机构', 'Independent government'],
  ['由政府主办', 'Sponsored government'],
]
const funding = [
  ['儿童保育与发展基金', 'Child Care and Development Fund'],
  ['启蒙计划', 'Head Start'],
  ['公共学前班', 'Public Pre-K'],
]
const homeGroups = [
  ['名录内', 'Listed providers'],
  ['名录外，有偿', 'Unlisted, paid'],
  ['名录外，无偿', 'Unlisted, unpaid'],
]
const views = [
  {
    id: 'chart-07_homeproviders',
    label: ['照护者人数', 'Providers'],
    note: [
      '统计为13岁以下儿童提供居家照护的人数。名录收录情况和持证情况是两个不同的问题。',
      'The survey counts people caring for children under 13 in a home setting. Whether a provider appears on a list and whether they hold a license are separate questions.',
    ],
  },
  {
    id: 'chart-08_homechildren',
    label: ['照护登记人次', 'Enrollments'],
    note: [
      '同一名儿童可能由多位照护者照顾，因此登记人次可能重复计算。',
      'A child who spends time with two providers can appear in both providers’ counts.',
    ],
  },
  {
    id: 'chart-09_nonstandard',
    label: ['常规时段外托育', 'Care outside standard hours'],
    note: [
      '各组中提供常规时段外托育的照护者占比。家庭仍需确认具体日期和可用时段。',
      'Each percentage shows the share of providers in that group offering care outside standard hours. Families still need to check which days and times are available.',
    ],
  },
]

function Bars({ id, labels }) {
  const { pair } = useLanguage()
  const data = series[id]
  const values = data.rows.map((row) => row.at(-1))
  const max = data.percent ? 100 : Math.max(...values)
  return (
    <ul className="provider-bars">
      {values.map((value, i) => (
        <li key={data.rows[i][0]}>
          <span>{pair(...labels[i])}</span>
          <strong>
            {data.percent
              ? value.toFixed(1) + '%'
              : Math.round(value * 1e6).toLocaleString('en-US')}
          </strong>
          <span className="provider-bar-track" aria-hidden="true">
            <span style={{ width: (value / max) * 100 + '%' }} />
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function USProviderOverview() {
  const { pair, text } = useLanguage()
  const [view, choose] = useState(views[0])
  return (
    <div className="us-provider-overview">
      <section className="research-system-overview">
        <div className="research-certified-heading">
          <h2>{pair('如何确定入园资格', 'How eligibility works')}</h2>
          <p>
            {pair(
              '同一家托育中心可能有几种入园方式。先问这三个问题。',
              'One center can offer several ways to enroll. Start with three questions.',
            )}
          </p>
        </div>
        <div className="research-system-grid">
          {steps.map(([title, body], i) => (
            <article key={title[1]}>
              <span className="research-card-number">0{i + 1}</span>
              <h3>{pair(...title)}</h3>
              <p>{pair(...body)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="research-certified-figures">
        <div className="research-certified-heading">
          <h2>{pair('美国托育机构概览', 'U.S. providers at a glance')}</h2>
          <p>
            {pair(
              '以下估算来自2024年全美幼教与托育调查。',
              'National estimates from the 2024 National Survey of Early Care and Education.',
            )}
          </p>
        </div>
        <div className="research-certified-grid">
          <figure>
            <figcaption>
              <h3>
                {pair('谁在运营托育中心？', 'Who runs child care centers?')}
              </h3>
              <p>
                {pair(
                  '按运营机构划分的中心占比。每所中心计一次，无论规模大小。',
                  'Share of centers by operator. A small center and a large one each count once.',
                )}
              </p>
            </figcaption>
            <Bars id="chart-05_auspice" labels={operators} />
            <small>
              {pair(
                '图中未列出其他类别和缺失数据，因此合计不足100%。',
                'Other and missing responses are omitted, so the shares total less than 100%.',
              )}
            </small>
          </figure>
          <figure>
            <figcaption>
              <h3>
                {pair(
                  '哪些公共项目提供资金？',
                  'Which public programs help pay for care?',
                )}
              </h3>
              <p>
                {pair(
                  '各项资金分别覆盖了多少比例的托育中心？',
                  'Share of centers that reported receiving funds from each program.',
                )}
              </p>
            </figcaption>
            <Bars id="chart-06_funding_overlap" labels={funding} />
            <p className="provider-example">
              {pair(
                '例如，一家中心可以为一个孩子接受托育补助，同时为另一个孩子开设公共学前班。',
                'One center could accept a child care subsidy for one child and offer a publicly funded Pre-K place to another.',
              )}
            </p>
            <small>
              {pair(
                '同一家中心可能出现在多项统计中，各项比例不能相加。',
                'A center can appear in several rows, so these percentages overlap.',
              )}
            </small>
          </figure>
          <figure className="provider-home-figure">
            <figcaption>
              <h3>
                {pair('家庭托育的三种情况', 'Who provides care at home?')}
              </h3>
              <p>
                {pair(
                  '调查先按照护者是否在名录内分组，再按是否收取报酬将名录外照护者分成两组。',
                  'The survey groups home-based providers by whether they appear on a provider list. It then separates unlisted caregivers into those who receive payment and those who provide unpaid care.',
                )}
              </p>
              <div
                className="guide-options"
                role="group"
                aria-label={text('家庭托育数据', 'Home-based care measure')}
              >
                {views.map((v) => (
                  <button
                    type="button"
                    key={v.id}
                    aria-pressed={view === v}
                    onClick={() => choose(v)}
                  >
                    {pair(...v.label)}
                  </button>
                ))}
              </div>
            </figcaption>
            <div aria-live="polite" aria-atomic="true">
              <strong>{pair(...view.label)} · 2024</strong>
              <Bars id={view.id} labels={homeGroups} />
              <small>{pair(...view.note)}</small>
            </div>
          </figure>
        </div>
      </section>
    </div>
  )
}
