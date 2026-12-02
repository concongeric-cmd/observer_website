import { useId, useState } from 'react'
import { articles } from '../../data/content'
import useLanguage from '../../hooks/useLanguage'
import DetailModalCard from '../common/DetailModalCard'
import SourceLink from '../common/SourceLink'

const themes = [
  {
    id: 'staff',
    title: ['人员与排班', 'People & staffing'],
    summary: ['从资格与排班入手，再看留任和专业学习。', 'Connect qualifications and shift coverage with retention and professional learning.'],
    steps: [['资格', 'Qualify'], ['排班', 'Roster'], ['留任', 'Retain']],
    matches: ({ volume, number }) => volume === 3 && number >= 3 && number <= 9,
  },
  {
    id: 'safety',
    title: ['安全与监督', 'Safety & oversight'],
    summary: ['把日常检查、事件响应和后续审查串联起来。', 'Connect everyday checks with incident response and evidence for review.'],
    steps: [['检查', 'Check'], ['应对', 'Respond'], ['复盘', 'Review']],
    matches: ({ volume, number }) => volume === 3 && (number <= 2 || number >= 10),
  },
  {
    id: 'cost',
    title: ['费用与经营', 'Costs & capacity'],
    summary: ['把家庭实际支付、人员成本和运营模式放在一起比较。', 'Read family fees alongside staffing costs and the provider’s operating model.'],
    steps: [['家庭费用', 'Fees'], ['人员成本', 'Staff costs'], ['供给名额', 'Capacity']],
    matches: ({ volume }) => volume === 2,
  },
  {
    id: 'family',
    title: ['家庭照护路径', 'Care for families'],
    summary: ['从申请到入园，再到临时照护、额外支持和升学过渡。', 'Follow families from application to placement, extra support, and transitions.'],
    steps: [['申请', 'Apply'], ['入园', 'Start care'], ['获得支持', 'Get support']],
    matches: ({ volume }) => volume === 5,
  },
]

const playbooks = [
  ['local-demand', ['判断本地需求', 'Read local demand'], ['在改变服务时段或年龄组合之前，先弄清哪些家庭尚未获得所需照护。', 'Identify unmet family needs before changing hours or the age mix.']],
  ['team-review', ['开展团队复盘', 'Run a team review'], ['用日常观察确定一个可以跟进的改进点。', 'Use everyday observations to choose one improvement the team can follow up.']],
  ['family-journey', ['梳理家庭入园过程', 'Map the family journey'], ['从首次咨询到入园适应，明确每次交接由谁负责。', 'Give each handoff an owner, from first enquiry to settling in.']],
]

export default function OperationsFieldGuide({ topics, renderTopic }) {
  const { pair, text } = useLanguage()
  const [activeId, setActiveId] = useState(themes[0].id)
  const topicListId = useId()
  const activeTheme = themes.find((theme) => theme.id === activeId)

  return (
    <div className="operations-field-guide">
      <section>
        <header className="section-heading">
          <div>
            <span className="eyebrow">{pair('按主题阅读', 'EXPLORE BY THEME')}</span>
            <h2>{pair('园所运营图解', 'The operations field guide')}</h2>
          </div>
        </header>
        <div className="operations-theme-grid" role="group" aria-label={text('运营主题', 'Operations themes')}>
          {themes.map((theme) => (
            <button
              className="operations-theme"
              type="button"
              key={theme.id}
              data-theme={theme.id}
              aria-pressed={activeId === theme.id}
              aria-controls={topicListId}
              onClick={() => setActiveId(theme.id)}
            >
              <span className="operations-theme-flow" aria-hidden="true">
                {theme.steps.map((step) => <span key={step[1]}>{pair(...step)}</span>)}
              </span>
              <strong>{pair(...theme.title)}</strong>
              <span className="operations-theme-summary">{pair(...theme.summary)}</span>
            </button>
          ))}
        </div>
        <section className="operations-topic-panel" id={topicListId}>
          <h3 aria-live="polite">{pair(...activeTheme.title)}</h3>
          <ul className="operations-topic-grid">
            {topics.filter(activeTheme.matches).map((topic) => (
              <li key={topic.id}>
                <DetailModalCard
                  className="operations-topic-trigger"
                  modalClassName="detail-modal-wide operations-reading-modal"
                  eyebrow={pair(...activeTheme.title)}
                  title={pair(...topic.title)}
                  ariaLabel={text(...topic.title)}
                  preview={pair(...topic.title)}
                >
                  {renderTopic(topic.id)}
                </DetailModalCard>
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section id="articles">
        <header className="section-heading">
          <div>
            <span className="eyebrow">{pair('从研究到行动', 'FROM RESEARCH TO ACTION')}</span>
            <h2>{pair('管理实践手册', 'Manager playbooks')}</h2>
          </div>
        </header>
        <div className="operations-playbook-grid">
          {playbooks.map(([id, title, description]) => {
            const article = articles.find((item) => item.id === id)
            return (
              <DetailModalCard
                className="operations-playbook"
                modalClassName="detail-modal-wide operations-reading-modal"
                key={id}
                eyebrow={pair(...article.category)}
                title={pair(...article.title)}
                ariaLabel={text(...title)}
                preview={(
                  <span className="operations-playbook-preview">
                    <strong>{pair(...title)}</strong>
                    <span>{pair(...description)}</span>
                    <small>{pair('阅读实践手册', 'Read the playbook')}</small>
                  </span>
                )}
              >
                <div className="operations-playbook-body">
                  <p>{pair(...article.intro)}</p>
                  {article.blocks.map((block, index) => (
                    <section key={block.title[1]}>
                      <h3>{pair(...block.title)}</h3>
                      <p>{pair(...block.text)}</p>
                      {index === 1 && (
                        <ol className="operations-playbook-steps">
                          {article.steps.map((step) => <li key={step[1]}>{pair(...step)}</li>)}
                        </ol>
                      )}
                    </section>
                  ))}
                  <footer className="detail-modal-references sector-modal-references">
                    <h3>{pair('来源与边界', 'Sources & limitations')}</h3>
                    {article.source && <SourceLink sourceId={article.source} />}
                    <p>{pair(
                      '这是编辑制作的实践框架。具体做法需结合当地要求。',
                      'This is an editorial framework. Adapt practices to applicable local requirements.',
                    )}</p>
                  </footer>
                </div>
              </DetailModalCard>
            )
          })}
        </div>
      </section>
    </div>
  )
}
