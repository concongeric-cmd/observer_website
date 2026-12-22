import useLanguage from '../../hooks/useLanguage'
import { usIndustryStates, usIndustryTopics } from '../../data/usIndustryReport'
import { usIndustryFigureSeries } from '../../data/usIndustryFigures'
import DetailModalCard from '../common/DetailModalCard'
import USIndustryTopicDetail from './USIndustryTopicDetail'
import { usSectorStories } from '../../data/usSectorStories'

const topics = new Map(usIndustryTopics.map((t) => [t.id, t]))
const states = ['california', 'colorado', 'maryland'].map((id) =>
  usIndustryStates.find((s) => s.id === id),
)
const enrollment = usIndustryFigureSeries['chart-03_enrollment']
const ages = [
  ['3岁以下', 'Under 3'],
  ['3至5岁，入学前', '3–5, before kindergarten'],
  ['学龄儿童', 'School age'],
]

// U.S. report, volume 1, chapter 2. The full account and its sources open in place.
const milestones = [
  [
    '1873',
    ['公立幼儿园', 'Public kindergarten'],
    [
      '苏珊·布洛在圣路易斯开办公立幼儿园。',
      'Susan Blow opens a public kindergarten in St. Louis.',
    ],
  ],
  [
    ['二战期间', 'World War II'],
    ['战时托育', 'Wartime care'],
    [
      '联邦资金帮助参与战时生产的家庭安排托育。',
      'Federal funds help families find care while parents work in wartime industries.',
    ],
  ],
  [
    '1965',
    ['启蒙计划', 'Head Start'],
    [
      '启蒙计划从暑期项目起步，为低收入家庭儿童提供早期学习机会。',
      'Head Start begins as a summer program for children from low-income families.',
    ],
  ],
  [
    '1990',
    ['托育补助', 'Child care subsidies'],
    [
      '联邦政府设立儿童保育与发展专项拨款，为各州提供托育补助资金。',
      'The Child Care and Development Block Grant helps states fund care for eligible families.',
    ],
  ],
  [
    '2021',
    ['疫情期间的临时援助', 'Pandemic relief'],
    [
      '美国救援计划为托育提供临时资金，帮助机构维持运营。',
      'The American Rescue Plan provides temporary funding to help child care providers stay open.',
    ],
  ],
]

function Metric({ label, title, chapter, note, children, detail }) {
  const { pair, text } = useLanguage()
  return (
    <DetailModalCard
      mountOnOpen
      className="sector-metric-card"
      modalClassName="detail-modal-wide us-tab-evidence-modal"
      eyebrow={pair(...label)}
      title={pair(...title)}
      ariaLabel={text(...title)}
      preview={
        <span className="sector-metric-preview">
          <span className="sector-metric-label">{pair(...label)}</span>
          {children}
          <span className="sector-metric-note">{pair(...note)}</span>
        </span>
      }
    >
      {detail || <USIndustryTopicDetail topic={topics.get(chapter)} />}
    </DetailModalCard>
  )
}

function StateComparison() {
  const { pair } = useLanguage()
  return (
    <>
      <p>
        {pair(
          '按年龄分别计算每个州参加州资助学前班的儿童比例。下表选取园所目录中三所美国学校所在的州。',
          'These are the three states represented in our school visits. Each percentage measures enrollment in state-funded Pre-K among children of that age across the state.',
        )}
      </p>
      <table className="state-prek-table">
        <caption>
          {pair(
            '州资助学前班入学率，2024–25学年',
            'State-funded Pre-K participation, 2024–25',
          )}
        </caption>
        <thead>
          <tr>
            <th scope="col">{pair('州', 'State')}</th>
            <th scope="col">{pair('3岁', 'Age 3')}</th>
            <th scope="col">{pair('4岁', 'Age 4')}</th>
          </tr>
        </thead>
        <tbody>
          {states.map((s) => (
            <tr key={s.id}>
              <th scope="row">{pair(...s.name)}</th>
              <td>{s.metrics.coverage3}%</td>
              <td>{s.metrics.coverage4}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {pair(
          '儿童也可能参加私立学前班或其他托育项目。仅凭这些比例无法判断有多少家庭找不到托育。',
          'Children may also attend private preschool or other programs. The figures alone cannot tell us how many families still need care.',
        )}
      </p>
      <small>
        {pair(
          '资料来源：NIEER《2025年学前教育状况》全国统计表',
          'Source · NIEER, The State of Preschool 2025, National Tables',
        )}
      </small>
    </>
  )
}

export default function USSectorDashboard() {
  const { pair, text } = useLanguage()
  return (
    <>
      <section className="sector-dashboard-block us-sector">
        <header className="sector-dashboard-heading">
          <h2>
            {pair('哪些孩子在接受托育？', 'Who uses early education and care?')}
          </h2>
          <span>
            {pair('选择图表查看数据和说明', 'Select a chart for details')}
          </span>
        </header>
        <div className="sector-metric-grid">
          <Metric
            label={['人口与入学', 'Births and enrollment']}
            title={['出生人数与入学率', 'Births and school enrollment']}
            chapter="volume-1-s3"
            note={[
              '出生人数有助于估计未来需求。入学率反映另一个年龄段的就学情况。',
              'Births help estimate future demand. Enrollment tells us about a different group of children already old enough for preschool.',
            ]}
          >
            <span className="sector-birth-stats">
              <span>
                <strong>{pair('361万', '3.61M')}</strong>
                <span>
                  {pair(
                    '2025年出生人数，暂定值',
                    'U.S. births in 2025, provisional',
                  )}
                </span>
              </span>
              <span>
                <strong>58.8%</strong>
                <span>
                  {pair(
                    '2024年3至4岁儿童入学率',
                    'Ages 3–4 enrolled in school in 2024',
                  )}
                </span>
              </span>
            </span>
          </Metric>
          <Metric
            label={[
              '托育中心在园人数 · 百万人次',
              'Center enrollment · millions',
            ]}
            title={['各年龄段的托育中心在园人数', 'Center enrollment by age']}
            chapter="volume-2-s3"
            note={[
              '据机构估算，2024年入园人数最多的是尚未进入幼儿班的3至5岁儿童。',
              'Centers reported the most enrollments among children ages 3–5 who had yet to start kindergarten.',
            ]}
          >
            <span className="us-age-chart">
              <span className="us-age-legend">
                {enrollment.columns.map((year) => (
                  <span key={year}>{year}</span>
                ))}
              </span>
              {enrollment.rows.map(([key, ...values], i) => (
                <span className="us-age-row" key={key}>
                  <span>{pair(...ages[i])}</span>
                  <span>
                    {values.map((v, j) => (
                      <span className="us-age-value" key={j}>
                        <span className="sector-bar-track" aria-hidden="true">
                          <span style={{ width: v * 20 + '%' }} />
                        </span>
                        <span>{v.toFixed(2)}</span>
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </span>
          </Metric>
          <Metric
            label={[
              '4岁儿童参加州资助学前班的比例 · 2024–25',
              'State Pre-K at age 4 · 2024–25',
            ]}
            title={[
              '三个州的学前班入学率',
              'Pre-K participation in three states',
            ]}
            detail={<StateComparison />}
            note={[
              '这里比较三所参访园所在州的全州数据。点击查看3岁和4岁儿童的差异。',
              'These statewide figures cover the three states in our school visits. Open the comparison to see ages 3 and 4 side by side.',
            ]}
          >
            <span className="sector-local-waiting">
              {states.map(({ id, name, metrics }) => (
                <span className="sector-local-waiting-row" key={id}>
                  <span>{pair(...name)}</span>
                  <span className="sector-bar-track">
                    <span style={{ width: metrics.coverage4 + '%' }} />
                  </span>
                  <span className="sector-local-value">
                    <strong>{metrics.coverage4}%</strong>
                  </span>
                </span>
              ))}
            </span>
          </Metric>
        </div>
        <div className="research-topic-cards sector-context-grid">
          {usSectorStories.map(({ id, label, title, summary }) => (
            <DetailModalCard
              key={id}
              mountOnOpen
              className="research-topic-card sector-context-card"
              modalClassName="detail-modal-wide us-tab-evidence-modal"
              eyebrow={pair(...label)}
              title={pair(...title)}
              summary={pair(...summary)}
            >
              <USIndustryTopicDetail topic={topics.get(id)} />
            </DetailModalCard>
          ))}
        </div>
      </section>
      <section className="sector-dashboard-block sector-system-block us-sector">
        <header className="sector-dashboard-heading">
          <h2>
            {pair(
              '美国幼教制度是怎样形成的？',
              'How did the U.S. system take shape?',
            )}
          </h2>
          <span>
            {pair(
              '从公立幼儿园到家庭补助',
              'From public kindergarten to family support',
            )}
          </span>
        </header>
        <div className="sector-timeline-panel">
          <div className="sector-timeline-heading">
            <div>
              <span>{pair('时间线', 'TIMELINE')}</span>
              <strong>{pair('五个重要节点', 'Five turning points')}</strong>
            </div>
            <DetailModalCard
              className="us-history-button"
              modalClassName="detail-modal-wide us-tab-evidence-modal"
              mountOnOpen
              title={pair(
                '美国幼教发展史',
                'The history of early education in the U.S.',
              )}
              ariaLabel={text('查看完整历史', 'Read the full history')}
              preview={pair('查看完整历史', 'Read the full history')}
            >
              <USIndustryTopicDetail topic={topics.get('volume-1-s2')} />
            </DetailModalCard>
          </div>
          <ol className="sector-timeline-strip">
            {milestones.map(([period, title, body]) => (
              <li key={title[1]}>
                <span>{Array.isArray(period) ? pair(...period) : period}</span>
                <strong>{pair(...title)}</strong>
                <small>{pair(...body)}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
