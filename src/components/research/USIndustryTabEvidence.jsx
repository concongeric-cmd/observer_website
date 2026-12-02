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
      ids: ['volume-1-s3', 'volume-2-s1', 'volume-1-s4', 'volume-6-s1'],
    },
    {
      title: ['制度发展与政策', 'History and policy'],
      ids: ['volume-1-s2', 'volume-1-s11', 'volume-1-s12'],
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
      title: ['从课程理念到教室实践', 'From curriculum to classroom practice'],
      ids: ['volume-4-s3', 'volume-4-s4', 'volume-4-s9', 'volume-1-s16'],
    },
    {
      title: ['如何解读教学效果', 'How to read evidence on learning'],
      ids: ['volume-4-s10', 'volume-4-s12', 'volume-4-s16'],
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
  const otherTopics = usIndustryTopics.filter(
    (topic) => topic.section === section && !featured.has(topic.id),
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
