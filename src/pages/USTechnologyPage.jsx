import { Link } from 'react-router'
import useLanguage from '../hooks/useLanguage'
import TechnologyBlueprint from '../components/research/TechnologyBlueprint'
import USIndustryTopicDetail from '../components/research/USIndustryTopicDetail'
import { countryResearch } from '../data/countryResearch'
import { usIndustryBase, usIndustryTopics } from '../data/usIndustryReport'

const procare = countryResearch['united-states'].technology.profiles[0]

const layers = [
  {
    id: 'software',
    label: ['园务与家园沟通', 'Administration and families'],
    title: ['园务软件', 'Child care management software'],
    preview: 'Procare · brightwheel',
    intro: [
      '同一套软件可以管理报名、签到、排班、收费和家园消息。',
      'One system can handle enrollment, check-in, staff scheduling, billing, and family messages.',
    ],
    examples: [
      [
        'Procare',
        [
          '提供网上报名、出勤记录、排班、家园沟通与付款。',
          'Offers online enrollment, attendance, scheduling, family messages, and payments.',
        ],
        [
          '先试着用它完成一天的工作，并核对收费与支持服务。',
          'Try a typical day’s tasks and check pricing and support.',
        ],
      ],
      [
        'brightwheel',
        [
          '提供签到、付款和家园沟通工具。',
          'Offers check-in, payments, and family messaging.',
        ],
        [
          '请教师和家长试用，看看日常操作是否更方便。',
          'Ask staff and families to try the day-to-day tasks.',
        ],
      ],
    ],
    workflows: [
      ['签到与接送', 'Check-in and pickup'],
      ['出勤核对与收费', 'Attendance and billing'],
      ['发送家园消息', 'Family updates'],
    ],
    limitTitle: ['试用时要核对什么', 'WHAT TO TEST'],
    limit: [
      '检查员工能查看哪些资料、能否导出记录，以及系统中断时如何继续工作。',
      'Check who can see each record, whether you can export it, and how staff will work during an outage.',
    ],
    topics: ['volume-1-s18'],
    companies: [
      ['procare', 'Procare'],
      ['brightwheel', 'brightwheel'],
    ],
    references: [
      [
        procare.sources[0],
        ['Procare 产品功能', 'Procare product capabilities'],
      ],
    ],
  },
  {
    id: 'data',
    label: ['隐私与责任', 'Privacy and oversight'],
    title: ['人工智能与儿童资料', 'AI and child data'],
    preview: '',
    intro: [
      '人工智能可以起草家园通知或整理获准使用的记录。教师负责核对内容，并决定哪些信息可以分享。',
      'AI can help draft family messages or organize notes the program is authorized to use. Staff check the details and decide what to share.',
    ],
    examples: [
      [
        ['家园通知草稿', 'Draft family messages'],
        [
          '用软件起草活动提醒、日程更新或给家长的消息。',
          'Use software to prepare an activity reminder, schedule update, or note to families.',
        ],
        [
          '发送前核对日期、事实和收件人。',
          'Check the dates, facts, and recipients before sending.',
        ],
      ],
      [
        ['儿童记录与照片', 'Child records and photos'],
        [
          '出勤、健康信息和照片各有不同的用途。',
          'Attendance records, health information, and photos serve different purposes.',
        ],
        [
          '向供应商确认谁能访问、保存多久，以及如何删除。',
          'Ask the vendor who can access the information, how long it stays stored, and how to delete it.',
        ],
      ],
    ],
    workflows: [
      ['设置员工权限', 'Set staff access'],
      ['核对家长授权', 'Check family permissions'],
      ['处理导出与删除', 'Export or delete records'],
    ],
    limitTitle: ['需要人工判断的事项', 'KEEP STAFF IN CHARGE'],
    limit: [
      '由专业人员判断儿童的发展和行为。采用软件前，先确认适用的隐私规则及供应商的资料处理方式。',
      'Leave decisions about children’s development and behavior to qualified staff. Before using a tool, check which privacy rules apply and how the vendor handles data.',
    ],
    topics: ['volume-3-s12'],
    references: [
      [
        procare.sources[1],
        [
          '美国教育部：学生隐私',
          'U.S. Department of Education: Student privacy',
        ],
      ],
      [
        procare.sources[2],
        ['美国联邦贸易委员会：儿童网络隐私', 'FTC: Children’s online privacy'],
      ],
    ],
  },
  {
    id: 'supplies',
    label: ['教室与日常服务', 'Classrooms and supplies'],
    title: ['教学用品与配套服务', 'Classroom materials and services'],
    preview: 'Lakeshore Learning · Kaplan Early Learning',
    intro: [
      '供应商为园所提供家具、教具、课程、培训和日常用品。有些服务还包括安排送货或布置整间教室。',
      'Providers buy furniture, learning materials, curriculum, training, and everyday supplies. Some suppliers also deliver and set up entire classrooms.',
    ],
    examples: [
      [
        'Lakeshore Learning',
        [
          '提供教具、家具及教室布置服务。',
          'Provides learning materials, furniture, and classroom setup.',
        ],
        [
          '核对报价是否包含送货、组装和更换。',
          'Check whether the quote includes delivery, assembly, and replacements.',
        ],
      ],
      [
        'Kaplan Early Learning',
        [
          '提供幼教材料、家具及课程支持。',
          'Provides early learning materials, furniture, and curriculum support.',
        ],
        [
          '结合儿童年龄与教师实际使用计划选购。',
          'Choose materials that suit the children’s ages and how teachers plan to use them.',
        ],
      ],
    ],
    workflows: [
      ['选择用品和教具', 'Choose supplies and materials'],
      ['安排送货和补货', 'Plan deliveries and restocking'],
      ['确认培训与后续支持', 'Check training and follow-up support'],
    ],
    limitTitle: ['比较供应商时', 'WHEN COMPARING SUPPLIERS'],
    limit: [
      '比较报价包含哪些产品与服务，以及后续费用。宣传中的成效需要另有证据支持。',
      'Compare what each quote includes and what it costs to keep using the products. Ask for evidence behind claims about results.',
    ],
    topics: ['volume-1-s9'],
    companies: [
      ['lakeshore-learning', 'Lakeshore Learning'],
      ['kaplan-early-learning', 'Kaplan Early Learning'],
    ],
  },
]

const topics = usIndustryTopics.filter(
  ({ section }) => section === 'technology',
)
const topicsById = new Map(topics.map((topic) => [topic.id, topic]))

function LayerLinks({ layer }) {
  const { pair } = useLanguage()
  return (
    <>
      {layer.companies?.length > 0 && (
        <div className="technology-layer-notes">
          <span>{pair('企业档案', 'Company profiles')}</span>
          {layer.companies.map(([id, name]) => (
            <Link key={id} to={usIndustryBase + '/companies/' + id}>
              {name} →
            </Link>
          ))}
        </div>
      )}
      {layer.references?.length > 0 && (
        <div className="technology-layer-notes">
          <span>{pair('参考资料', 'References')}</span>
          {layer.references.map(([url, title]) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {pair(...title)} ↗
            </a>
          ))}
        </div>
      )}
    </>
  )
}

export default function USTechnologyPage() {
  return (
    <TechnologyBlueprint
      className="us-technology-blueprint"
      layers={layers}
      numberedLayers={false}
      showBackground={false}
      topics={topics}
      topicModalClassName="us-tab-evidence-modal"
      renderTopic={(id) => <USIndustryTopicDetail topic={topicsById.get(id)} />}
      renderLayerLinks={(layer) => <LayerLinks layer={layer} />}
    />
  )
}
