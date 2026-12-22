import { usSectorSources } from '../../data/usSectorStories'
import SchoolSources, { ReferenceLinks } from './SchoolSources'
import { policyResources } from '../../data/policyResources'
import { Link } from 'react-router'
import { useState } from 'react'
import useCountry from '../../hooks/useCountry'
import useLanguage from '../../hooks/useLanguage'
import { researchSources } from '../../data/countryResearch'
import usSources from '../../data/us-industry/sources.json'
import { usIndustryFigureSeries } from '../../data/usIndustryFigures'
import SchoolExamples from './SchoolExamples'

const tabs = (report) => [
  ['入园情况', report ? 'Waiting lists' : 'Pre-K enrollment'],
  ['托育资源', report ? 'Available places' : 'Child care centers'],
  ['费用与补贴', 'Fees & support'],
]
const us = [
  {
    question: [
      '有多少孩子参加州资助的学前教育？',
      'Who attends state-funded Pre-K?',
    ],
    copy: [
      '按年龄查看儿童入学比例。这里仅统计州资助的学前教育项目，无法反映所有家庭的托育需求。',
      'These percentages show how many children of each age attend state-funded Pre-K. Families may use other kinds of care, so enrollment alone cannot tell us how many still need a place.',
    ],
    scope: [
      '美国，2024–25学年，各年龄组儿童占比，约数',
      'U.S. 2024–25 school year, approximate share of each age group',
    ],
    rows: [
      [['3岁', 'Age 3'], 9],
      [['4岁', 'Age 4'], 37],
    ],
    percent: true,
    links: [
      [
        ['NIEER 学前教育年鉴', 'NIEER preschool yearbook'],
        usSources[13].urls[0],
      ],
    ],
    next: 'overview?view=states&metric=coverage4',
    action: ['比较各州入学比例', 'Compare participation by state'],
  },
  {
    question: ['托育中心数量有变化吗？', 'Has the number of centers changed?'],
    copy: [
      '调查估计值略有下降，但差异无统计显著性。中心数与可提供的名额数不同。',
      'The second estimate is lower, but the survey did not establish a significant change. A count of centers also tells us little about how many children each one can serve.',
    ],
    scope: [
      '美国，中心式托育机构估计数及约95%置信区间',
      'U.S. center-based providers, estimates with approximate 95% intervals',
    ],
    rows: usIndustryFigureSeries['chart-04_center_ci'].rows.map(
      ([year, value, low, high]) => [[year, year], value, low, high],
    ),
    links: [
      [
        ['全美幼教与托育调查', 'National Survey of Early Care and Education'],
        usSources[73].urls[0],
      ],
    ],
    next: 'types',
    action: ['了解服务类型', 'Explore provider types'],
  },
  {
    question: ['家庭实际承担多少托育费？', 'What does a family pay for care?'],
    copy: [
      '全国平均价格来自47个州的资料。估算一个家庭的实际支出时，需核对孩子的年龄、服务时长和可获得的补贴。',
      'The national price estimate uses data from 47 states. To estimate one family’s bill, check the child’s age, the hours covered and any assistance the family receives.',
    ],
    scope: [
      '美国，2025年，托育年均价格估算值',
      'U.S. estimated annual child care price, 2025',
    ],
    value: '$13,184',
    label: ['全国年均价格', 'National annual average'],
    links: [
      [['托育价格报告', 'Child Care Aware of America'], usSources[14].urls[0]],
      [
        ['家庭费用补助', 'Financial assistance options'],
        researchSources['us-assistance'].url,
      ],
    ],
    next: 'overview?view=states&metric=centerInfant',
    action: ['比较各州婴儿托育价格', 'Compare infant care prices'],
  },
]
function japanTopics(report) {
  const n = report.national
  const agency = [
    ['儿童家庭厅', 'Children and Families Agency'],
    report.sources.J01.urls[0],
  ]
  return [
    {
      question: [
        '有多少儿童仍在等候入园？',
        'How many children are waiting for care?',
      ],
      copy: [
        '官方等待人数统计使用特定标准。要了解某个家庭的情况，还需查看当地的年龄分组和托育时间。',
        'The official count includes children who meet the waiting list criteria. To understand a family’s options, check its municipality, the child’s age and the hours needed.',
      ],
      scope: [
        '日本，4月1日官方等待人数，2026年为暂定值',
        'Japan, children on official waiting lists on April 1. The 2026 count is provisional.',
      ],
      rows: [
        [['2025', '2025'], 2254],
        [['2026', '2026'], n.waiting],
      ],
      links: [
        [['2025年统计', '2025 figures'], report.sources.J01.urls[1]],
        [['2026年统计', '2026 figures'], agency[1]],
      ],
      next: 'overview?view=regions&sort=waiting',
      action: ['比较各地等待人数', 'Compare local waiting lists'],
    },
    {
      question: [
        '有多少保育名额已被使用？',
        'How many childcare places are in use?',
      ],
      copy: [
        '全国约' +
          n.publishedUtilisation +
          '%的保育名额已使用。即使全国尚有空余，某个社区也可能缺少适合特定年龄的名额。',
        'Children use ' +
          n.publishedUtilisation +
          '% of the places counted nationwide. A neighborhood can still lack places for a particular age group.',
      ],
      scope: [
        '日本，2026年4月1日保育所等暂定数据，未涵盖全部幼稚园',
        'Japan, April 1, 2026. Provisional childcare figures exclude some kindergartens.',
      ],
      rows: [
        [['核定名额', 'Places'], n.capacity],
        [['在园儿童', 'Children enrolled'], n.children],
      ],
      links: [agency],
      next: 'overview?view=regions&sort=utilisation',
      action: ['比较各地使用率', 'Compare use of places'],
    },
    {
      question: [
        '减免后还需支付哪些费用？',
        'Which costs can remain after fee relief?',
      ],
      copy: [
        '先查家庭可获得哪些减免，再向园所核对餐费、交通费和延时托管费。不同地区可能有额外补贴。',
        'Check which fees the family qualifies to have reduced. Then ask the school about meals, transport and extended care. Local support can vary.',
      ],
      scope: [
        '日本全国制度与东京都政策，依据2026年10月的报告',
        'Japan and Tokyo guidance in the October 2026 report',
      ],
      items: [
        ['基本保教费', 'Core fees'],
        ['餐费与交通', 'Meals and transport'],
        ['延时托管', 'Extended care'],
      ],
      links: [
        [['全国费用减免', 'National fee relief'], report.sources.J06.urls[0]],
        [['东京都费用减免', 'Tokyo fee relief'], report.sources.J16.urls[0]],
      ],
      next: 'research/volume-2-s8',
      action: ['了解减免范围', 'Read about fee relief'],
    },
  ]
}

const policyNames = {
  'us-licensing': ['托育许可', 'ChildCare.gov licensing'],
  'us-inspections': ['检查记录', 'ChildCare.gov inspections'],
  'us-assistance': ['家庭补助', 'Financial assistance'],
  'us-headstart': ['启蒙计划标准', 'Head Start standards'],
  'us-nces': ['美国国家教育统计中心', 'NCES enrollment figures'],
}
export default function PolicyGuide({ report, blocks = [], children }) {
  const { slug } = useCountry()
  const { pair, text } = useLanguage()
  const [choice, choose] = useState(0)
  const topics = report ? japanTopics(report) : us
  const item = topics[choice]
  const max = item.percent
    ? 100
    : Math.max(1, ...(item.rows || []).map((row) => row[3] || row[1]))
  const fmt = (v) => v.toLocaleString('en-US')
  return (
    <>
      <SchoolExamples policy />
      <section className="guide-policy">
        <span className="guide-kicker">
          {pair('从一所园到全国', 'The national picture')}
        </span>
        <div
          className="guide-options"
          role="group"
          aria-label={text('政策主题', 'Policy topic')}
        >
          {tabs(report).map((t, i) => (
            <button
              key={t[1]}
              type="button"
              aria-pressed={i === choice}
              onClick={() => choose(i)}
            >
              {pair(...t)}
            </button>
          ))}
        </div>
        <div className="policy-spread" aria-live="polite">
          <div>
            <h2>{pair(...item.question)}</h2>
            <p>{pair(...item.copy)}</p>
            <Link className="guide-link" to={'/' + slug + '/' + item.next}>
              {pair(...item.action)} →
            </Link>
          </div>
          <figure>
            {item.rows?.map(([name, v, low, high]) => (
              <div className="guide-stat" key={name[1]}>
                <div>
                  {name[0] === name[1] ? name[0] : pair(...name)}
                  <strong>
                    {fmt(v)}
                    {item.percent ? '%' : ''}
                  </strong>
                </div>
                <div className="guide-track" aria-hidden="true">
                  <span style={{ width: (100 * v) / max + '%' }} />
                </div>
                {low != null && (
                  <small>
                    {fmt(low)}–{fmt(high)}
                  </small>
                )}
              </div>
            ))}
            {item.items?.map((t, i) => (
              <div key={t[1]} className="cost-line">
                <span>0{i + 1}</span>
                {pair(...t)}
              </div>
            ))}
            {item.value && (
              <div className="guide-price">
                <strong>{item.value}</strong>
                {pair(...item.label)}
              </div>
            )}
            <figcaption>{pair(...item.scope)}</figcaption>
          </figure>
        </div>
      </section>
      {children}
      <div className="topic-source-stack policy-source-stack">
        <h2>{pair('参考资料：', 'References:')}</h2>
        <SchoolSources topic="sector" />
        <details className="topic-appendix">
          <summary>
            {pair('全国数据与政策来源', 'National data and policy sources')}
          </summary>
          {topics.map((t) => (
            <div className="source-item" key={t.question[1]}>
              <strong>{pair(...t.question)}</strong>
              <ReferenceLinks
                links={t.links.map(([title, url]) => [pair(...title), url])}
              />
            </div>
          ))}
          {slug === 'united-states' &&
            usSectorSources.map(([title, ids]) => (
              <div className="source-item" key={title[1]}>
                <strong>{pair(...title)}</strong>
                <ReferenceLinks
                  links={ids.flatMap((id) =>
                    usSources[id].urls.map((url, i) => [
                      usSources[id].title +
                        (usSources[id].urls.length > 1
                          ? ' (' + (i + 1) + ')'
                          : ''),
                      url,
                    ]),
                  )}
                />
              </div>
            ))}
          {blocks.map((b) => (
            <div className="source-item" key={b.title[1]}>
              <strong>{pair(...b.title)}</strong>
              <ReferenceLinks
                links={b.sources.map((id) => [
                  pair(...policyNames[id]),
                  researchSources[id].url,
                ])}
              />
            </div>
          ))}
        </details>
        <PolicyResourcesSection resources={policyResources[slug]} pair={pair} />
      </div>
    </>
  )
}
function PolicyResourcesSection({ resources, pair }) {
  return (
    <details className="policy-references topic-appendix">
      <summary>{pair('官方资料', 'Official sources')}</summary>

      {resources.map((item) => (
        <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
          <span>{pair(...item.title)}</span>
          <span>
            {item.publisher.includes(' / ')
              ? pair(...item.publisher.split(' / '))
              : item.publisher}{' '}
            ↗
          </span>
        </a>
      ))}
    </details>
  )
}
