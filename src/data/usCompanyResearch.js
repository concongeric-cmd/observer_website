import report from './usCompanyReport.json'
import { usCompanyNames } from './usCompanyNames'
import { countryResearch } from './countryResearch'

export const usCompanyRoles = [
  ['operator', '园所运营', 'Center operations'],
  ['employer', '雇主福利', 'Employer benefits'],
  ['franchise', '特许经营', 'Franchising'],
  ['curriculum', '课程与评估', 'Curriculum & assessment'],
  ['software', '运营软件', 'Management software'],
  ['supplies', '材料与空间', 'Materials & space'],
]

const descriptions = [
  [
    ['operator'],
    '直接运营幼教中心和学龄儿童服务点。',
    'Operates early education centers and school-age sites.',
  ],
  [
    ['operator', 'employer'],
    '运营托育中心，也为雇主提供备用托育和教育咨询。',
    'Runs child care centers and offers employer-sponsored back-up care and education advising.',
  ],
  [
    ['operator'],
    '以多个品牌运营托育中心，包括 La Petite Academy 和 Childtime。',
    'Operates child care under several brands, including La Petite Academy and Childtime.',
  ],
  [
    ['operator'],
    '收购并运营使用不同地方品牌的学校。',
    'Acquires and operates schools under a mix of local brands.',
  ],
  [
    ['franchise'],
    '由当地加盟商运营学校，披露成熟园所的经营样本。',
    'Local franchisees run the schools. Its disclosures include results for a sample of mature sites.',
  ],
  [
    ['franchise'],
    '把学前课程体系与当地加盟商的园所投资结合起来。',
    'Combines a preschool curriculum with locally operated franchise schools.',
  ],
  [
    ['franchise'],
    '为当地加盟商提供课程、品牌和开园支持。',
    'Offers curriculum, branding and opening support to local franchisees.',
  ],
  [
    ['franchise'],
    '为加盟园提供课程、品牌角色和运营支持。',
    'Gives franchise schools a curriculum, branded characters and operating support.',
  ],
  [
    ['franchise'],
    '以加盟模式提供托育，开园成本取决于场地方案。',
    'Provides child care through franchises, with startup costs that vary by real estate model.',
  ],
  [
    ['curriculum'],
    '提供 Creative Curriculum、GOLD 评估工具和教师培训。',
    'Provides The Creative Curriculum, GOLD assessment tools and educator training.',
  ],
  [
    ['curriculum'],
    '用 CLASS 工具观察师幼互动，并为教师提供培训。',
    'Provides CLASS tools for observing teacher-child interactions, along with educator training.',
  ],
  [
    ['software', 'curriculum'],
    '把签到、收费和家园沟通软件扩展到课程服务。',
    'Combines attendance, billing and family communication tools with curriculum services.',
  ],
  [
    ['software'],
    '提供招生、出勤、收费和家园沟通软件。',
    'Provides enrollment, attendance, billing and family communication software.',
  ],
  [
    ['supplies'],
    '供应教学材料和家具，也提供整间教室的布置服务。',
    'Supplies learning materials and furniture and helps set up entire classrooms.',
  ],
  [
    ['supplies', 'curriculum'],
    '供应教具和家具，并提供课程和专业支持。',
    'Supplies classroom materials and furniture alongside curriculum and professional support.',
  ],
]

const tableSources = {
  1: ['42', '43', '44', '99', '107', '110', '113', '115'],
  3: ['43'],
  6: ['99'],
  14: ['111', '112'],
  17: [
    '42',
    '43',
    '44',
    '99',
    '100',
    '101',
    '102',
    '103',
    '104',
    '105',
    '107',
    '109',
    '110',
    '111',
    '113',
    '115',
  ],
  18: ['44', '107', '109', '110', '112', '113', '115'],
  21: ['43', '99', '102', '111', '112'],
}

const chartReadings = {
  e01: 'Mean revenue rose from about $2.10 million in 2022 to $2.51 million in 2025. Median revenue rose from about $1.96 million to $2.33 million. The mature-center table gives exact values and annual sample sizes.',
  e02: 'Mean EBITDA rose from about $465,000 in 2022 to $547,000 in 2025. Median EBITDA rose from about $401,000 to $475,000. EBITDA is earnings before interest, taxes, depreciation and amortization. See the mature-center table for exact values.',
  e03: 'For the 620 reporting mature schools, the report recalculates wages at 38.63%, occupancy at 13.15%, other costs at 26.43%, and EBITDA at 21.80% of average revenue. Component shares are rounded.',
  e04: 'The estimated initial investment differs by who provides the building. The table shows separate ranges for landlord construction, renovation of a leased building, and purchase and construction.',
  e05: 'The main roles shown are center operations, employer benefits, franchising, curriculum and assessment, management software, and materials and space. The role filters and tags in the directory list the company assignments.',
  e06: 'The system had 665 operating schools at year-end. The disclosure counted 620 mature schools with data, eight mature schools without enough data, and 37 new schools.',
  e07: 'Of 558 schools at year-end, 520 were active all year and 357 were active all year and reported rent. The reported top quarters comprised 130 schools for revenue and 89 for EBITDA. Their averages were $3,586,393 and $768,966 respectively. In the two groups, 49 and 39 schools met or exceeded their respective averages.',
  e08: 'The completed transaction had a net purchase price of $1,860 million. The January 2024 announcement projected $260 million in revenue and $95 million in EBITDA for the twelve months ended March 31, 2025.',
}

function prepareSection(section) {
  const blocks = section.blocks.map((block) => {
    if (block.type === 'figure') {
      return { ...block, reading: chartReadings[block.id.slice(-3)] }
    }
    if (block.type === 'table' && tableSources[section.number]) {
      return { ...block, sources: tableSources[section.number] }
    }
    return block
  })

  if (section.number === 3) {
    const tableIndex = blocks.findIndex((block) => block.type === 'table')
    const table = blocks[tableIndex]
    blocks.splice(tableIndex + 1, 0, {
      type: 'chart',
      id: 'us-bright-horizons-margins',
      title: 'Bright Horizons operating margin by segment',
      titleZh: 'Bright Horizons 各业务板块营业利润率',
      caption:
        'Global segments, year ended December 31, 2025. Operating margin (%) is unadjusted operating income divided by segment revenue.',
      captionZh:
        '全球业务板块，截至2025年12月31日的财年。营业利润率（%）为未经调整的营业利润除以该板块营收。',
      groups: [
        {
          rows: table.rows.slice(0, -1).map(([label, , , margin]) => ({
            label: label.text,
            display: margin.text,
            value: Number.parseFloat(margin.text),
          })),
        },
      ],
      sources: ['43'],
    })
  }

  return { ...section, blocks }
}

const sections = report.sections.map(prepareSection)
const comparison = sections.find(({ number }) => number === 17)
const comparisonRows = comparison.blocks.find(
  ({ type }) => type === 'table',
).rows
const companySearchAliases = {
  kindercare: ['金德尔', '金德凯尔', '金德尔托育', 'Crème School', 'Champions'],
  'bright-horizons': ['光明地平线', '光明前景', '光明视野', '备用托育'],
  'learning-care-group': ['学习关怀集团', 'Tutor Time'],
  'cadence-education': ['凯登斯教育'],
  goddard: ['戈达德', '戈达德学校', '幼儿园加盟'],
  primrose: ['普里姆罗斯', '报春花学校', '幼儿园加盟'],
  'kiddie-academy': ['儿童学院', '幼儿园加盟'],
  'the-learning-experience': ['学习体验', '幼儿园加盟'],
  'lightbridge-academy': ['光桥学院', '幼儿园加盟'],
  'teaching-strategies': ['教学策略', '创意课程', '课程评估'],
  teachstone: ['师幼互动', '课堂评估'],
  brightwheel: ['家园沟通', '托育软件'],
  procare: ['托育软件', '托育管理软件'],
  'lakeshore-learning': ['湖岸学习', '教室家具'],
  'kaplan-early-learning': ['卡普兰', '卡普兰早期学习'],
}
const [earlierBrightHorizons] =
  countryResearch['united-states'].companies.profiles

export const usCompanyReport = {
  checked: report.checked,
  sources: {
    ...report.sources,
    'bright-horizons-annual': {
      title: earlierBrightHorizons.sourceTitles[0],
      note: 'Earlier site verification date: ' + earlierBrightHorizons.checked,
      urls: earlierBrightHorizons.sources,
    },
  },
  comparison,
  context: sections.filter(({ number }) => number === 1 || number > 17),
  companies: Object.entries(usCompanyNames).map(([id, name], index) => {
    const [roles, zh, en] = descriptions[index]
    const { title, blocks } = sections[index + 1]
    const profileBlocks =
      id === 'bright-horizons'
        ? [
            ...blocks,
            {
              type: 'paragraph',
              textZh:
                '其年度报告还将教师招聘与留任、人工成本、需求变化与数据安全列为经营风险。',
              text: 'Its annual filing also identifies teacher recruitment and retention, labor costs, changes in demand, and data security as operating risks.',
              sources: ['bright-horizons-annual'],
            },
          ]
        : blocks
    const sourceIds = new Set(
      profileBlocks.flatMap((block) => [
        ...(block.sources || []),
        ...(block.rows || []).flatMap((row) =>
          row.flatMap((cell) => cell.sources || []),
        ),
      ]),
    )
    return {
      id,
      name,
      roles,
      summary: [zh, en],
      searchAliases: companySearchAliases[id],
      title,
      blocks: profileBlocks,
      sourceIds: [...sourceIds],
      comparison: comparisonRows[index],
    }
  }),
}
