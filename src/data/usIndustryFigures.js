import { usIndustryStates } from './usIndustryReport'

const stateNames = Object.fromEntries(
  usIndustryStates.map(({ id, name }) => [id, name[1]]),
)
const staff = ['Lead teachers and teachers', 'Assistants and aides']
const homeCare = [
  'Listed providers',
  'Unlisted paid providers',
  'Unlisted unpaid providers',
]
const segments = [
  'Full-service center-based care',
  'Back-up care',
  'Educational advisory and other',
]
const historicNote =
  'The 2019 values are approximate readings from the supplied graph. The 2024 values are stated in the report text.'

const rows = (labels, ...series) =>
  labels.map((label, index) => [
    label,
    ...series.map((values) => values[index]),
  ])
const bar = (columns, data, options = {}) => ({
  kind: 'bars',
  columns,
  rows: data,
  ...options,
})
const years = (labels, earlier, recent, options = {}) =>
  bar(['2019', '2024'], rows(labels, earlier, recent), options)
const line = (column, labels, values, options = {}) => ({
  kind: 'line',
  columns: [column],
  rows: rows(labels, values),
  ...options,
})
const scatter = (columns, data, options = {}) => ({
  kind: 'scatter',
  columns,
  rows: data,
  ...options,
})
const interval = (data) => ({
  kind: 'interval',
  columns: ['Center estimate', 'Approx. lower bound', 'Approx. upper bound'],
  rows: data,
  note: 'The center estimates are rounded in the report. The interval bounds are approximate readings from the original chart.',
})

const ranked = (column, select, limit, options) =>
  bar(
    [column],
    usIndustryStates
      .map((s) => [s.name[1], select(s.metrics)])
      .filter(([, value]) => value !== null)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit),
    options,
  )
const compareStates = (keyX, keyY) =>
  usIndustryStates
    .map(({ name, metrics }) => [name[1], metrics[keyX], metrics[keyY]])
    .filter((row) => row.slice(1).every((value) => value !== null))

// NIEER 2025 Yearbook, Table 7. The selected jurisdictions and order match the supplied figure.
const fundingMix = [
  ['New York', 6719, 8748, 1473],
  ['California', 14907, 6, 213],
  ['Washington', 13484, 387, 4],
  ['Kentucky', 5080, 4963, 3642],
  ['Oklahoma', 5749, 5227, 1457],
  ['Vermont', 9591, 514, 1832],
  ['Nebraska', 2008, 3993, 5925],
  ['West Virginia', 8810, 46, 3061],
  ['Maryland', 7933, 3966, 0],
  ['Maine', 6363, 4334, 55],
  ['Alabama', 7651, 3090, 0],
  ['Virginia', 6120, 3640, 896],
]

export const usIndustryFigureSeries = {
  'chart-01_revenue': line(
    'Revenue (USD billions)',
    ['2020', '2021', '2022', '2023', '2024'],
    [44.23291, 51.293734, 58.427444, 62.97048, 65.546955],
  ),
  // ALFRED vintage 2026-10-15, to match the supplied October report before later revisions.
  'chart-02_employment': line(
    'Jobs (thousands)',
    ['May', 'Jun', 'Jul', 'Aug', 'Sep'],
    [1092.2, 1096.8, 1090.2, 1088.6, 1086.3],
    {
      note: 'Uses the October 15, 2026 data vintage. Later releases can revise the same months.',
      source: 'https://alfred.stlouisfed.org/series?seid=CES6562440001&vintage_date=2026-10-15',
    },
  ),
  'chart-03_enrollment': years(
    [
      'Under age three',
      'Ages three to five, before kindergarten',
      'School age',
    ],
    [2.16, 4.98, 2.53],
    [2.36, 4.78, 1.85],
    { note: historicNote, approximate: [0] },
  ),
  'chart-04_center_ci': interval([
    ['2019', 121000, 111000, 131000],
    ['2024', 117000, 108000, 126000],
  ]),
  'chart-05_auspice': bar(
    ['Centers (%)'],
    rows(
      [
        'Independent for-profit',
        'Chain or franchise for-profit',
        'Independent nonprofit',
        'Sponsored nonprofit',
        'Independent government',
        'Sponsored government',
      ],
      [32.6, 6, 27.8, 12.4, 4.9, 13.8],
    ),
    { percent: true },
  ),
  'chart-06_funding_overlap': years(
    ['CCDF', 'Head Start', 'Public Pre-K'],
    [47, 25, 42],
    [50.2, 24.9, 42.4],
    { percent: true, note: historicNote, approximate: [0] },
  ),
  'chart-07_homeproviders': years(
    homeCare,
    [0.08, 1.05, 4.02],
    [0.0816, 0.892, 3.65],
    { note: historicNote, approximate: [0] },
  ),
  'chart-08_homechildren': years(
    homeCare,
    [0.77, 3.33, 7.36],
    [0.668, 3.64, 6.83],
    { note: historicNote, approximate: [0] },
  ),
  'chart-09_nonstandard': years(homeCare, [24, 48, 58], [18.6, 40.7, 55.3], {
    percent: true,
    note: historicNote,
    approximate: [0],
  }),
  'chart-10_workforce': years(staff, [85.3, 50.7], [102, 53.1]),
  'chart-11_meanwage': years(staff, [16.8, 13], [20, 18.1]),
  'chart-12_medianwage': years(staff, [13, 11], [17, 15]),
  'chart-13_wellbeing': years(
    ['Self-rated fair or poor health', 'Screened at risk of depression'],
    [17, 8],
    [25, 16],
    { percent: true, approximate: [0, 1] },
  ),
  'chart-14_bfam_revenue': bar(
    ['Revenue (USD billions)'],
    rows(segments, [2.081119, 0.727988, 0.1245]),
  ),
  'chart-15_bfam_profit': bar(
    ['Reported', 'Adjusted'],
    rows(segments, [66.093, 221.61, 26.962], [114.353, 222.111, 26.962]),
  ),
  'chart-16_bfam_margin': bar(
    ['Operating margin (%)'],
    rows(segments, [3.18, 30.44, 21.66]),
    { percent: true },
  ),
  'chart-17_coverage4': ranked(
    'Age four coverage (%)',
    (m) => m.coverage4,
    20,
    { percent: true },
  ),
  'chart-18_coverage3': ranked(
    'Age three coverage (%)',
    (m) => m.coverage3,
    20,
    { percent: true },
  ),
  'chart-19_stateperchild': ranked(
    'State funding per enrolled child (USD)',
    (m) => m.statePerChild,
    20,
  ),
  'chart-20_centerinfant': ranked(
    'Annual center-based price (USD)',
    (m) => m.centerInfant,
    20,
  ),
  'chart-21_fccinfant': ranked(
    'Annual family child care price (USD)',
    (m) => m.familyInfant,
    20,
  ),
  'chart-22_access_funding': scatter(
    ['Age four coverage (%)', 'State funding per enrolled child (USD)'],
    compareStates('coverage4', 'statePerChild'),
    { xMax: 100 },
  ),
  'chart-23_price_access': scatter(
    ['Age four coverage (%)', 'Center-based infant price (USD/year)'],
    compareStates('coverage4', 'centerInfant'),
    { xMax: 100 },
  ),
  'chart-25_center_fcc': scatter(
    ['Family child care price (USD/year)', 'Center-based price (USD/year)'],
    compareStates('familyInfant', 'centerInfant'),
  ),
  'chart-26_pricegap': ranked(
    'Center-based price minus family child care price (USD/year)',
    (m) =>
      m.centerInfant === null || m.familyInfant === null
        ? null
        : m.centerInfant - m.familyInfant,
    20,
  ),
  'chart-27_statefunding': ranked(
    'Total state funding (USD billions)',
    (m) => m.stateTotal / 1e9,
    15,
  ),
  'chart-29_fundingmix': bar(['State', 'Local', 'Federal'], fundingMix, {
    stacked: true,
  }),
}

function reportNumber(value) {
  return Number(value.replaceAll(',', ''))
}

export function industryFiguresFromStateText(volume) {
  const quality = []
  const growth = []
  const headStart = []
  for (const { id, topicId, metrics } of usIndustryStates) {
    const name = stateNames[id]
    const prose = volume[topicId]
      .flatMap((b) => (b.type === 'paragraph' ? [b.text] : []))
      .join(' ')
    const score = prose.match(/([\d.]+) out of 10/)
    if (score) quality.push([name, metrics.coverage4, Number(score[1])])
    const change = prose.match(
      /age four students (increased|decreased) by ([\d,]+)/,
    )
    if (change && change[1] === 'increased')
      growth.push([name, reportNumber(change[2])])
    const slots = prose.match(
      /([\d,]+) Head Start Preschool funded slots and ([\d,]+) Early Head Start/,
    )
    if (slots)
      headStart.push([name, reportNumber(slots[1]), reportNumber(slots[2])])
  }
  return {
    'chart-24_quality_access': scatter(
      ['Age four coverage (%)', 'Policy benchmarks met (out of 10)'],
      quality,
      { xMax: 100, yMax: 10 },
    ),
    'chart-28_enrollmentchange': bar(
      ['Additional enrolled four-year-olds'],
      growth.sort((a, b) => b[1] - a[1]).slice(0, 15),
    ),
    'chart-30_headstart': bar(
      ['Head Start Preschool', 'Early Head Start'],
      headStart.sort((a, b) => b[1] + b[2] - a[1] - a[2]).slice(0, 15),
      { stacked: true },
    ),
  }
}
