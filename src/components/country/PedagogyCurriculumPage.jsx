import { useId, useState } from 'react'
import useLanguage from '../../hooks/useLanguage'
import useCountry from '../../hooks/useCountry'
import { curriculumGuide } from '../../data/curriculumGuide'
import { curriculumExamples } from '../../data/curriculumExamples'
import { pedagogyCurriculum } from '../../data/pedagogyCurriculum'
import SchoolSources from './SchoolSources'
import SchoolExamples from './SchoolExamples'
import './curriculum-guide.css'

const areaDescriptions = {
  japan: [
    [
      '身体活动、生活节奏、安全与身心健康。',
      'Movement, daily habits, safety, and well-being.',
    ],
    [
      '与成人建立信任，与同伴合作并理解他人。',
      'Trust with adults, cooperation, and empathy with peers.',
    ],
    [
      '探索自然、材料、季节与日常环境。',
      'Explore nature, materials, seasons, and everyday surroundings.',
    ],
    ['倾听、交流想法并分享故事。', 'Listen, share ideas, and tell stories.'],
    [
      '通过动作、艺术、声音与游戏表达感受。',
      'Convey ideas and feelings through movement, art, sound, and play.',
    ],
  ],
  'united-states': [
    [
      '主动尝试、持续投入并灵活调整。',
      'Initiative, persistence, and flexible thinking.',
    ],
    [
      '建立关系、理解情绪并与同伴合作。',
      'Relationships, understanding emotions, and working with peers.',
    ],
    [
      '倾听、交流并用语言理解故事。',
      'Listening, communicating, and making sense of stories.',
    ],
    [
      '观察、推理、预测并解决问题。',
      'Observing, reasoning, predicting, and solving problems.',
    ],
    [
      '运用感官、协调身体动作并操作材料。',
      'Using the senses, coordinating movement, and handling materials.',
    ],
  ],
}

const activities = [
  ['园艺', 'Gardening'],
  ['积木', 'Building with blocks'],
  ['绘本', 'Story time'],
]

function ActivityStudy({ guide, content, slug }) {
  const { pair, text } = useLanguage()
  const [selected, setSelected] = useState(0)
  const tableId = useId()
  const [activity, ...actions] = curriculumExamples[slug][selected]
  const domains = content.blocks[1].items
  return (
    <section className="course-activity">
      <div className="course-head">
        <div>
          <span className="guide-kicker">
            {pair('学习目标', 'Learning goals')}
          </span>
          <h2>{pair(...guide.areasTitle)}</h2>
          <p>{pair(...guide.areasIntro)}</p>
        </div>
        <div
          className="guide-options"
          role="group"
          aria-label={text('选择示例活动', 'Choose an example activity')}
        >
          {activities.map((label, i) => (
            <button
              key={label[1]}
              type="button"
              aria-pressed={selected === i}
              aria-controls={tableId}
              onClick={() => setSelected(i)}
            >
              {pair(...label)}
            </button>
          ))}
        </div>
      </div>
      <div id={tableId} className="course-matrix">
        <div className="course-labels" aria-hidden="true">
          <span>{pair('学习领域', 'Learning area')}</span>
          <span>{pair('学习内容', 'What children practise')}</span>
          <span>{pair(...activity)}</span>
        </div>
        <span className="course-announce" role="status">
          {pair(...activity)}
        </span>
        <dl>
          {domains.map((name, i) => (
            <div key={name[1]} className="course-row">
              <dt>{pair(...name)}</dt>
              <dd>{pair(...areaDescriptions[slug][i])}</dd>
              <dd>
                <span className="course-mobile-label">{pair(...activity)}</span>
                {pair(...actions[i])}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default function PedagogyCurriculumPage({ researchContent }) {
  const { slug } = useCountry()
  const { pair } = useLanguage()
  const guide = curriculumGuide[slug],
    content = pedagogyCurriculum[slug]
  const sources = [
    ...content.sources.map((s) => {
      const [zh, en] = s.publisher.split(' · ')
      return {
        title: s.title,
        url: s.url,
        publisher: slug === 'japan' ? [zh, en] : [zh, zh],
      }
    }),
    ...guide.sources.map(([zh, en, title, url]) => ({
      publisher: [zh, en],
      title,
      url,
    })),
  ]
  return (
    <div className="country-guide course-page">
      <section className="course-overview">
        <header>
          <span className="guide-kicker">
            {pair('课程概览', 'Curriculum overview')}
          </span>
          <h2>{pair(...guide.title)}</h2>
          <p>{pair(...guide.lead)}</p>
          <p>{pair(...guide.context)}</p>
        </header>
        <div className="course-models">
          {guide.rows.map(([title, subtitle, copy], i) => (
            <article key={title[1]}>
              <span className="course-number">0{i + 1}</span>
              <div>
                <h3>{pair(...title)}</h3>
                <strong>{pair(...subtitle)}</strong>
                <p>{pair(...copy)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ActivityStudy key={slug} guide={guide} content={content} slug={slug} />
      <section className="course-progression">
        <span className="guide-kicker">
          {pair('教学设计示例', 'Sample teaching sequence')}
        </span>
        <h2>{pair(...guide.progressionTitle)}</h2>
        <p>{pair(...guide.progressionIntro)}</p>
        <ol>
          {guide.progression.map(([title, copy], i) => (
            <li key={title[1]}>
              <span className="course-number">0{i + 1}</span>
              <h3>{pair(...title)}</h3>
              <p>{pair(...copy)}</p>
            </li>
          ))}
        </ol>
      </section>
      <SchoolExamples />
      {researchContent}
      <div className="topic-source-stack">
        <h2>{pair('参考资料：', 'References:')}</h2>
        <SchoolSources topic="curriculum" />
        <details className="topic-appendix">
          <summary>
            {pair(
              '课程指导文件与教学示例依据',
              'Curriculum guidance and teaching sources',
            )}
          </summary>
          {sources.map((s) => (
            <div className="source-item" key={s.url}>
              <strong>
                {s.publisher[0] === s.publisher[1]
                  ? s.publisher[0]
                  : pair(...s.publisher)}
              </strong>
              <div className="reference-links">
                <a href={s.url} target="_blank" rel="noreferrer">
                  {pair(...s.title)} ↗
                </a>
              </div>
            </div>
          ))}
        </details>
      </div>
    </div>
  )
}
