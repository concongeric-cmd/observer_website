import { useId, useRef, useState } from 'react'
import useLanguage from '../../hooks/useLanguage'
import DetailModalCard from '../common/DetailModalCard'
import CountryEvidencePage from '../country/CountryEvidencePage'

const japanLayers = [
  {
    id: '04',
    label: ['园门之外', 'Outside the gate'],
    title: ['家园沟通与照片分享', 'Family connection & photo sharing'],
    preview: 'Sen · CoDMON',
    intro: ['让家庭了解孩子的一日生活，并为教师留出照护时间。', 'Give families a window into the childcare day while keeping educators available for care.'],
    examples: [
      ['Sen · Hai Cheese!', ['园所摄影、相册与在线照片销售。', 'Centre photography, albums, and online photo sales.'], ['照片销售额与软件订阅收入应分开看。', 'Photo sales and software subscription revenue are different measures.']],
      ['CoDMON', ['出勤通知、接送变更与家园消息。', 'Attendance notices, pickup changes, and messages to families.'], ['确认谁能访问消息，以及园所如何处理未送达的通知。', 'Check who can access messages and how the centre handles missed notifications.']],
    ],
    workflows: [['报告缺勤与接送变更', 'Report absences and pickup changes'], ['取得照片分享同意', 'Confirm consent for photo sharing'], ['向家庭传达日常信息', 'Send daily updates to families']],
    limit: ['照片和消息能补充日常沟通。遇到健康变化、情绪困扰或家庭疑问，仍应由教师与家长直接沟通。', 'Photos and messages support routine updates. Health changes, concerns about a child, and family questions still need a direct conversation.'],
    topics: ['volume-7-s9', 'volume-7-s14', 'volume-7-s15'],
  },
  {
    id: '03',
    label: ['园务办公室', 'Office and administration'],
    title: ['园务软件、收费与 AI 草稿', 'Childcare software, billing & AI drafting'],
    preview: 'CoDMON',
    intro: ['把考勤、记录与收费连起来，减少重复录入。', 'Connect attendance, records, and billing to reduce repeat entry.'],
    examples: [
      ['CoDMON', ['考勤、收费、记录与行政管理。', 'Attendance, billing, records, and centre administration.'], ['采购时核对权限、数据导出和系统中断后的备用流程。', 'Check access controls, data export, and what staff do during an outage.']],
      [['AI 草稿', 'AI drafting'], ['根据教师记录生成可供编辑的草稿。', 'Turn educator notes into a draft for editing.'], ['确认数据如何保存、处理和删除。', 'Check how data is stored, processed, and deleted.']],
    ],
    workflows: [['核对考勤', 'Reconcile attendance'], ['检查费用及例外', 'Review charges and exceptions'], ['审阅草稿与归档', 'Review and file drafts']],
    limit: ['教师负责核对事实、解释儿童的行为，并决定可以向家庭分享什么。', 'Educators verify the facts, interpret children’s behaviour, and decide what can be shared with families.'],
    topics: ['volume-7-s7', 'volume-7-s8', 'volume-7-s11', 'volume-7-s12', 'volume-7-s13', 'volume-4-s16'],
  },
  {
    id: '02',
    label: ['教室安全', 'Classroom safety'],
    title: ['联网设备与午睡观察', 'Connected sensors & nap monitoring'],
    preview: 'UniFa / Lookmee',
    intro: ['设备可以提示教师查验情况，观察记录则帮助下一班了解发生了什么。', 'Devices can prompt a check, and observation records can help the next shift understand what happened.'],
    examples: [
      ['UniFa / Lookmee', ['午睡监测辅助与观察记录。', 'Nap-monitoring aids and observation records.'], ['产品安装次数与独立园所数采用不同口径。', 'One centre can account for more than one product installation.']],
    ],
    workflows: [['记录午睡观察', 'Record nap observations'], ['核实提示并采取行动', 'Verify alerts and respond'], ['交接设备状态与记录', 'Hand over device status and notes']],
    limit: ['教师继续直接观察，并按园所流程应对警报或设备失效。', 'Staff continue direct observation and follow centre procedures for alerts or device failure.'],
    topics: ['volume-7-s10'],
  },
  {
    id: '01',
    label: ['实体基础', 'Physical foundation'],
    title: ['空间、绘本、餐食与尿布', 'Spaces, picture books, meals & diapers'],
    preview: 'BABY JOB · Froebel-kan · BorneLund',
    intro: ['实体用品与供应服务决定园所每天能为儿童提供什么。', 'The physical layer supplies the spaces and materials children and staff use every day.'],
    examples: [
      ['BABY JOB', ['按订阅提供尿布和湿巾。', 'Diapers and wipes supplied by subscription.'], ['确认谁付费、谁补货及如何取消。', 'Check who pays, who replenishes stock, and how families cancel.']],
      ['Froebel-kan · BorneLund', ['绘本、游戏材料与学习空间资源。', 'Picture books, play materials, and resources for learning spaces.'], ['结合具体年龄组与园所的使用计划选择材料。', 'Choose materials based on the age group and how educators plan to use them.']],
    ],
    workflows: [['选择空间与材料', 'Choose spaces and materials'], ['安排送货并核对库存', 'Arrange delivery and check stock'], ['明确费用和补充责任', 'Assign costs and replenishment duties']],
    limit: ['用品订阅可以改变采购方式。教师和运营人员仍需核查餐食、尺码、安全与儿童的实际需求。', 'Subscriptions can change purchasing. Staff still check meals, fit, safety, and what children need.'],
    topics: ['volume-7-s1', 'volume-7-s2', 'volume-7-s3', 'volume-7-s4', 'volume-7-s5', 'volume-7-s6'],
  },
]

export default function TechnologyBlueprint({
  topics,
  renderTopic,
  layers = japanLayers,
  numberedLayers = true,
  showBackground = true,
  renderLayerLinks,
  className = '',
  topicModalClassName = 'technology-note-modal',
}) {
  const { pair, text } = useLanguage()
  const [selected, setSelected] = useState(layers[0].id)
  const panelId = useId()
  const panelRef = useRef(null)
  const layer = layers.find(({ id }) => id === selected)
  const layerLabel = (item) => numberedLayers
    ? pair(`第 ${item.id} 层 · ${item.label[0]}`, `Layer ${item.id} · ${item.label[1]}`)
    : pair(...item.label)

  return (
    <section className={`country-topic-content research-page technology-blueprint ${className}`}>
      <header className="section-heading country-tab-heading technology-blueprint-header">
        <div>
          <span className="eyebrow">{pair('看见园所背后的工具', 'THE TOOLS BEHIND THE DAY')}</span>
          <h2>{pair('技术与服务', 'Technology & Services')}</h2>
        </div>
      </header>
      <div className="technology-blueprint-card">
        <div className="technology-blueprint-layout">
          <div className="technology-layer-picker" role="group" aria-label={numberedLayers ? text('选择要查看的技术层', 'Choose a layer to inspect') : text('技术与服务类别', 'Technology and services categories')}>
            {numberedLayers && <span className="eyebrow">{pair('选择要查看的技术层', 'SELECT A LAYER TO INSPECT')}</span>}
            {layers.map((item) => (
              <button type="button" key={item.id} aria-controls={panelId} aria-pressed={item.id === selected} onClick={() => {
                setSelected(item.id)
                if (panelRef.current) panelRef.current.scrollTop = 0
              }}>
                <span className="technology-layer-caption"><span>{layerLabel(item)}</span><span>{item.preview}</span></span>
                <strong>{pair(...item.title)}</strong>
              </button>
            ))}
          </div>
          <section id={panelId} className="technology-layer-detail" ref={panelRef} tabIndex={0} aria-labelledby={panelId + '-title'}>
            <span className="technology-layer-kicker">{layerLabel(layer)}</span>
            <h3 id={panelId + '-title'} aria-live="polite">{pair(...layer.title)}</h3>
            <p>{pair(...layer.intro)}</p>
            <h4>{pair('代表实例与核对要点', 'KEY EXAMPLES & WHAT TO CHECK')}</h4>
            <dl className="technology-layer-examples">
              {layer.examples.map(([name, description, check]) => (
                <div key={Array.isArray(name) ? name[1] : name}>
                  <dt>{Array.isArray(name) ? pair(...name) : name}</dt>
                  <dd>{pair(...description)}<small>{pair(...check)}</small></dd>
                </div>
              ))}
            </dl>
            <div className="technology-layer-impacts">
              <section>
                <h4>{pair('涉及的日常工作', 'WORKFLOWS TOUCHED')}</h4>
                <ul>{layer.workflows.map((item) => <li key={item[1]}>{pair(...item)}</li>)}</ul>
              </section>
              <aside>
                <h4>{pair(...(layer.limitTitle || ['自动化到哪里为止', 'WHERE AUTOMATION STOPS']))}</h4>
                <p>{pair(...layer.limit)}</p>
              </aside>
            </div>
            <div className="technology-layer-notes">
              <span>{pair('相关研究', 'Related research')}</span>
              {topics.filter((topic) => layer.topics.includes(topic.id)).map((topic) => (
                <DetailModalCard
                  key={topic.id}
                  mountOnOpen
                  className="technology-note-button"
                  modalClassName={`detail-modal-wide ${topicModalClassName}`}
                  eyebrow={layerLabel(layer)}
                  title={pair(...topic.title)}
                  preview={pair(...topic.title)}
                  ariaLabel={text(...topic.title)}
                >
                  {renderTopic(topic.id)}
                </DetailModalCard>
              ))}
            </div>
            {renderLayerLinks?.(layer)}
          </section>
        </div>
        {showBackground && <div className="technology-blueprint-footer">
          <DetailModalCard
            className="technology-note-button"
            modalClassName="detail-modal-wide technology-note-modal"
            eyebrow={pair('背景资料', 'BACKGROUND MATERIAL')}
            title={pair('早期研究与来源', 'Earlier research and sources')}
            preview={pair('早期研究与来源', 'Earlier research and sources')}
            ariaLabel={text('早期研究与来源', 'Earlier research and sources')}
          >
            <CountryEvidencePage sectionId="technology" />
          </DetailModalCard>
        </div>}
      </div>
    </section>
  )
}
