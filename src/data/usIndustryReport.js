import index from './us-industry/index.json'
import { sections } from './content'
import { matchesSearch, searchTerms } from './search'

export const usIndustryBase = '/united-states'
export const usIndustryCutoff = index.cutoff
export const usIndustryStates = index.states.map((state) =>
  state.id === 'district-of-columbia'
    ? { ...state, name: ['华盛顿特区', state.name[1]] }
    : state,
)

const stateSearchAliases = {
  california: ['加州', '加利福尼亞州'],
  'district-of-columbia': [
    '哥伦比亚特区',
    '哥倫比亞特區',
    '華盛頓特區',
    '华府',
    '華府',
    'Washington DC',
    'Washington, D.C.',
  ],
  florida: ['佛州', '佛羅里達州'],
  massachusetts: ['麻州', '麻萨诸塞州', '麻薩諸塞州', '馬薩諸塞州'],
  'new-york': ['纽约', '紐約州'],
  pennsylvania: ['宾州', '賓州', '賓夕法尼亞州'],
  texas: ['得州', '德州', '德克萨斯州', '德克薩斯州', '得克薩斯州'],
  washington: ['華盛頓州'],
}

const stateIdsByAlias = new Map(
  Object.entries(stateSearchAliases).flatMap(([stateId, aliases]) =>
    aliases.map((alias) => [searchTerms(alias).join(' '), stateId]),
  ),
)

export function matchesUSStateSearch(stateId, name, terms) {
  const exactAlias = stateIdsByAlias.get(terms.join(' '))
  if (exactAlias) return stateId === exactAlias
  return matchesSearch(
    [...name, stateId, ...(stateSearchAliases[stateId] || [])],
    terms,
  )
}

const volumeTitlesZh = [
  '行业概况与历史',
  '市场、资金与园所运营',
  '监管、质量与教师队伍',
  '课程、儿童发展与研究证据',
  '公共项目与服务体系',
  '家庭可及性与专项服务',
  '50个州及华盛顿特区档案',
]

// Navigation titles in Chinese for the supplied English chapters, in report order.
const chapterTitlesZh = [
  '行业定义与服务结构|行业发展史|市场概况与核心数据|家庭需求与地区差异|收费与支付机制|公共项目与财政安排|托育中心的经营模式|典型企业案例|供应链与服务商|监管与合规|2026年重点政策变化|州与城市制度案例|质量评价与专业标准|教师队伍与职业发展|课程理念与日常教学|儿童观察与家园沟通|融合教育与儿童权利|数字化与人工智能|教育效果研究与争议|主要矛盾与未来观察|常见问题|核心术语|如何理解数据和图表',
  '衡量行业规模的四种方式|家庭需求与地方市场|服务机构构成|价格与家庭支出|支付机制与制度激励|公共学前教育与市场变化|单个园所的经营模式|企业模式比较|雇主与供应链|资本与风险|以假设案例理解园所收支|市场研究的三个可检验命题',
  '多层监管|人员安排与设施|人员能力与日常监督|检查与问责|安全与应急|结构与过程质量|教师队伍统计|薪酬与留任|身心健康与行为支持|资质与专业学习|跨行业劳动力市场|数据与人工智能|2026年政策评估|机构如何改进质量|三种教师队伍政策比较',
  '标准、课程与教学|婴幼儿|游戏与有目的的教学|主要课程取向|语言与读写|数学、科学与工程|社会情感与自我调节|身体活动、户外与艺术|观察与评价|如何解读因果研究|经典与当代项目|不同研究为何得出不同结果|成本与收益|如何看待宣传与证据|如何整理研究证据|课程实施与公平',
  '公共项目的共同结构|启蒙计划的综合服务|启蒙计划数据|婴幼儿与早期启蒙计划|CCDF管理与服务机构参与|州级学前教育设计|营养与膳食|特殊教育与早期干预|家访与家庭支持|宗教、社区与部落服务|军人家庭与学龄儿童照护|治理与财政可持续性|各级资金如何影响一线服务|CCDF财政数据的时间范围',
  '服务可及性的多重条件|收入与申请负担|单亲与多子女家庭|就业与照护|非标准时段照护|乡村与偏远地区|城市与高成本社区|多语言与移民家庭|残障与复杂支持需求|流动与住房不稳定|家庭压力与合作|质量信息与选择|公平与实际机会|家庭数据与评估设计|家庭体验研究设计',
].map((titles) => titles.split('|'))

const titleOverrides = {
  'volume-1-s7': 'Child care center operations and business models',
  'volume-1-s9': 'Supply chain and service providers',
  'volume-1-s14': 'Teaching workforce and career development',
  'volume-2-s7': 'The business model of an individual center',
  'volume-2-s11': 'A worked example of center finances',
  'volume-4-s3': 'Play and intentional teaching',
  'volume-4-s10': 'How to read causal research',
  'volume-4-s14': 'Distinguishing promotional claims and evidence',
  'volume-6-s5': 'Care outside standard hours',
}

export const usIndustryVolumes = index.volumes.map((volume) => ({
  ...volume,
  title: [volumeTitlesZh[volume.number - 1], volume.title],
}))

export const usIndustrySections = [
  ...sections
    .filter(([id]) => id !== 'centres')
    .map(([id, zh, en]) => [id, zh, en]),
  ['overview', '全国概况', 'National overview'],
  ['regions', '州级数据', 'State data'],
]

export const usIndustryTopics = index.topics.map((topic) => ({
  ...topic,
  title: topic.stateId
    ? usIndustryStates.find(({ id }) => id === topic.stateId).name
    : [
        chapterTitlesZh[topic.volume - 1][topic.number - 1],
        titleOverrides[topic.id] || topic.title,
      ],
  recordType: topic.stateId
    ? 'regional_statistic'
    : topic.volume === 5
      ? 'public_program'
      : 'industry_topic',
}))

export function usIndustryTopicPath(topic) {
  return topic.stateId
    ? usIndustryBase + '/regions/' + topic.stateId
    : usIndustryBase + '/research/' + topic.id
}

export function industryChapterSources(blocks) {
  return [
    ...new Set(
      blocks.flatMap((block) => [
        ...(block.sources || []),
        ...(block.rows || []).flatMap((row) => row.flatMap(([, ids]) => ids)),
      ]),
    ),
  ].sort((a, b) => Number(a) - Number(b))
}
const volumeFiles = import.meta.glob('./us-industry/volume-*.json', {
  import: 'default',
})
const loadedVolumes = new Map()

export function loadUSIndustryVolume(volume) {
  if (!loadedVolumes.has(volume)) {
    loadedVolumes.set(
      volume,
      volumeFiles[`./us-industry/volume-${volume}.json`](),
    )
  }
  return loadedVolumes.get(volume)
}
