import { usSectorStories } from '../../data/usSectorStories'
import { Link } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import DetailModalCard from '../common/DetailModalCard'
import USIndustryTopicDetail from './USIndustryTopicDetail'
import cardSummaries from '../../data/usIndustryCardSummaries'
import { usIndustryBase, usIndustryTopics } from '../../data/usIndustryReport'

const groupsBySection = {
  sector: [
    {
      title: ['全国市场、需求与服务可及性', 'Market, demand and access'],
      ids: ['volume-2-s1', 'volume-2-s2', 'volume-6-s1'],
    },
    {
      title: ['政策与监管', 'Policy and oversight'],
      ids: ['volume-1-s11', 'volume-1-s12', 'volume-3-s1', 'volume-3-s13'],
    },
  ],
  types: [
    {
      title: ['服务类型与机构构成', 'Service types and provider structure'],
      ids: ['volume-1-s1', 'volume-2-s3', 'volume-2-s6'],
    },
    {
      title: ['公共项目如何提供服务', 'How public programs provide care'],
      ids: ['volume-5-s3', 'volume-5-s5', 'volume-5-s6'],
    },
  ],
  curriculum: [
    {
      title: ['课程目标与教学方法', 'Curriculum goals and teaching approaches'],
      ids: ['volume-4-s1', 'volume-4-s2', 'volume-4-s3', 'volume-4-s4'],
    },
    {
      title: ['语言、数学、科学与艺术', 'Language, math, science and the arts'],
      ids: ['volume-4-s5', 'volume-4-s6', 'volume-4-s7', 'volume-4-s8'],
    },
    {
      title: ['观察、评估与学习支持', 'Observation, assessment and inclusion'],
      ids: ['volume-4-s9', 'volume-1-s16', 'volume-4-s16'],
    },
    {
      title: ['教学研究与证据', 'Research on teaching and outcomes'],
      ids: [
        'volume-4-s10',
        'volume-4-s11',
        'volume-4-s12',
        'volume-4-s13',
        'volume-4-s14',
        'volume-4-s15',
      ],
    },
  ],
  companies: [
    {
      title: ['企业模式与财务口径', 'Company models and financial definitions'],
      ids: ['volume-1-s8', 'volume-2-s8', 'volume-2-s9', 'volume-2-s10'],
    },
  ],
}

const topicsById = new Map(usIndustryTopics.map((topic) => [topic.id, topic]))

function TopicCard({ topic }) {
  const { pair } = useLanguage()
  return (
    <DetailModalCard
      mountOnOpen
      className="research-topic-card"
      modalClassName="detail-modal-wide us-tab-evidence-modal"
      title={pair(...topic.title)}
      summary={pair(...cardSummaries[topic.id])}
    >
      <USIndustryTopicDetail topic={topic} />
    </DetailModalCard>
  )
}

export default function USIndustryTabEvidence({ section }) {
  const { pair } = useLanguage()
  const groups = groupsBySection[section] || []
  const featured = new Set(groups.flatMap(({ ids }) => ids))
  if (section === 'sector') {
    for (const { id } of usSectorStories) featured.add(id)
    featured.add('volume-1-s2')
    featured.add('volume-1-s3')
  }
  const otherTopics = usIndustryTopics.filter(
    (topic) => topic.section === section && !featured.has(topic.id),
  )
  if (['sector', 'types', 'curriculum'].includes(section))
    return (
      <section className="topic-reading">
        <h2>{pair('延伸阅读', 'Further reading')}</h2>
        {[
          ...groups,
          ...(otherTopics.length
            ? [
                {
                  title: ['其他研究', 'More research'],
                  ids: otherTopics.map((t) => t.id),
                },
              ]
            : []),
        ].map(({ title, ids }) => (
          <details key={title[1]}>
            <summary>
              {pair(...title)} <small>{ids.length}</small>
            </summary>
            {ids.map((id) => (
              <TopicCard key={id} topic={topicsById.get(id)} />
            ))}
          </details>
        ))}
        <Link
          className="guide-link"
          to={usIndustryBase + '/overview?view=library&section=' + section}
        >
          {pair('浏览研究目录', 'Browse the research library')} →
        </Link>
      </section>
    )
  return (
    <section className="us-tab-evidence">
      <header className="section-heading country-tab-heading">
        <h2>{pair('研究与数据', 'Research and data')}</h2>
      </header>
      <div className="us-tab-evidence-groups">
        {groups.map(({ title, ids }) => (
          <section className="us-tab-evidence-group" key={title[1]}>
            <h3>{pair(...title)}</h3>
            <div className="research-topic-cards">
              {ids.map((id) => (
                <TopicCard key={id} topic={topicsById.get(id)} />
              ))}
            </div>
          </section>
        ))}
      </div>
      {otherTopics.length > 0 && (
        <details className="us-tab-evidence-more">
          <summary>
            {pair(
              `更多主题（${otherTopics.length}）`,
              `More topics (${otherTopics.length})`,
            )}
          </summary>
          <div className="research-topic-cards">
            {otherTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </details>
      )}
      <Link
        className="us-industry-link"
        to={usIndustryBase + '/research?section=' + section}
      >
        {pair('在研究目录中浏览', 'Browse in the research library')} →
      </Link>
    </section>
  )
}
