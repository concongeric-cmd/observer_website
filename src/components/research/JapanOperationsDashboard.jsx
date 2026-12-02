import { useId, useState } from 'react'
import useLanguage from '../../hooks/useLanguage'

const day = [
  ['07:30', ['开园与晨间交接', 'Opening and morning arrivals'], ['早班负责签到、家长交接与室内照护。', 'Opening staff split arrival, family handover, and room supervision.'], ['核对签到、接送授权与健康信息。', 'Check attendance, authorised pickup contacts, and health notes.'], ['核对入园时间是否在约定照护时段内。', 'Check whether arrival falls within the booked care window.']],
  ['09:30', ['晨间游戏与照护', 'Morning play and care'], ['按年龄与活动区域安排人员，并为休息留出替班。', 'Assign staff by age group and activity space, with cover for breaks.'], ['转场时清点人数，检查户外场地。', 'Count children at transitions and check outdoor spaces.'], ['核对适用的基础费用及减免。', 'Check the applicable base fee and any relief.']],
  ['11:30', ['午餐', 'Lunch and mealtime care'], ['安排餐食准备、分餐与进餐照护。', 'Coordinate food preparation, serving, and mealtime supervision.'], ['核对过敏信息、餐食和进餐所需协助。', 'Match food to allergy records and check feeding support needs.'], ['确认餐费包含在基本费用内还是另计。', 'Check whether meals are included or charged separately.']],
  ['13:00', ['午睡与安静活动', 'Nap and quiet activities'], ['保留午睡观察人员，并照顾不午睡的儿童。', 'Roster staff for nap checks and for children who stay awake.'], ['遵守园所安全睡眠流程并记录检查。', 'Follow the centre’s safe-sleep procedure and record checks.'], ['核对预约时段，午睡是日程的一部分。', 'Check the booked care window. Naps are part of the daily routine.']],
  ['16:00', ['离园与交接', 'Departure and handover'], ['分配交接人员，同时保持各区域的照护。', 'Assign pickup duties while maintaining cover in each room.'], ['向获授权者交接，并记录离园。', 'Release children to authorised adults and record departures.'], ['记录离园时间，以核对是否使用延时照护。', 'Record departure times to identify any extended care used.']],
  ['18:30', ['傍晚延时照护', 'Extended evening care'], ['晚班覆盖延时儿童，并安排最后交接。', 'Late-shift staff cover extended care and the final handover.'], ['如合班，核对监管安排及紧急联系方式。', 'If rooms combine, check supervision and emergency contacts.'], ['按园所与市町村规则核对延时费用和补助。', 'Check extended-care fees and subsidies under provider and municipal rules.']],
]

const ratios = [
  [['0岁（婴儿）', 'Age 0 (infants)'], 3],
  [['1岁', 'Age 1'], 6, ['达到1:5的园所可适用额外补助。', 'A separate funding supplement supports 1 educator per 5 one-year-olds.']],
  [['2岁', 'Age 2'], 6],
  [['3岁', 'Age 3'], 15, ['修订后由1:20改为1:15，过渡安排可能适用。', 'The revised standard moved from 1:20 to 1:15. Transitional provisions may apply.']],
  [['4–5岁', 'Ages 4–5'], 25, ['修订后由1:30改为1:25，过渡安排可能适用。', 'The revised standard moved from 1:30 to 1:25. Transitional provisions may apply.']],
]

const staffingSource = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/e4b817c9-5282-4ccc-b0d5-ce15d7b5018c/b9bfd72b/20260507_policies_hoiku_231.pdf'

export default function JapanOperationsDashboard() {
  const { pair, text } = useLanguage()
  const [hour, setHour] = useState(0)
  const [age, setAge] = useState(3)
  const timelineId = useId()
  const staffingId = useId()
  const [time, activity, staffing, safety, fees] = day[hour]
  const [ageLabel, children, note] = ratios[age]

  return (
    <div className="operations-dashboard">
      <header className="section-heading country-tab-heading operations-dashboard-title">
        <div>
          <span className="eyebrow">{pair('园所的一日如何运转', 'WHAT KEEPS A CENTRE RUNNING')}</span>
          <h2>{pair('运营与管理', 'Operations & Management')}</h2>
        </div>
      </header>

      <section className="operations-day">
        <span className="eyebrow">{pair('日程、安全与费用', 'SCHEDULE, SAFETY & FEES')}</span>
        <h3>{pair('从07:30到18:30的一天', 'A centre day from 07:30 to 18:30')}</h3>
        <p>{pair('此为示例日程。选择时间，查看园所需要考虑什么。', 'Choose a time to explore an illustrative schedule. Hours and charges vary by centre.')}</p>
        <div className="operations-hour-list" role="group" aria-label={text('选择时间', 'Choose a time')}>
          {day.map(([slot, label], index) => (
            <button key={slot} type="button" aria-pressed={index === hour} aria-controls={timelineId} onClick={() => setHour(index)}>
              <strong>{slot}</strong>
              <span>{pair(...label)}</span>
            </button>
          ))}
        </div>
        <div className="operations-hour-detail" id={timelineId} aria-live="polite">
          <div><strong className="operations-time">{time}</strong><h4>{pair(...activity)}</h4></div>
          <div><span className="eyebrow">{pair('在岗人员', 'STAFFING ON DUTY')}</span><p>{pair(...staffing)}</p></div>
          <div><span className="eyebrow">{pair('安全检查', 'SAFETY CHECKPOINT')}</span><p>{pair(...safety)}</p></div>
          <div><span className="eyebrow">{pair('费用核对', 'FEES TO CHECK')}</span><p>{pair(...fees)}</p></div>
        </div>
      </section>

      <section className="operations-staffing">
        <div>
          <span className="eyebrow">{pair('年龄与人员配置', 'STAFFING BY AGE')}</span>
          <h3>{pair('一名保育员对应多少名儿童？', 'How many children per educator?')}</h3>
          <p>{pair('选择年龄，比较保育所的全国人员配置标准。', 'Choose an age group to compare Japan’s national nursery-school staffing standards.')}</p>
          <div className="operations-age-list" role="group" aria-label={text('选择年龄', 'Choose an age group')}>
            {ratios.map(([label, count], index) => (
              <button key={label[1]} type="button" aria-pressed={index === age} aria-controls={staffingId} onClick={() => setAge(index)}>
                <span>{pair(...label)}</span><strong>1 : {count}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="operations-ratio-card" id={staffingId} aria-live="polite">
          <header>
            <span className="eyebrow">{pair('保育所人员配置', 'NURSERY SCHOOL STAFFING')}</span>
            <h4>{pair(`${ageLabel[0]}：1名保育员对应${children}名儿童`, `${ageLabel[1]}: 1 educator per ${children} children`)}</h4>
          </header>
          <div className="operations-ratio-diagram" aria-hidden="true">
            <div className="operations-educator"><b>1</b><small>{pair('保育员', 'Educator')}</small></div>
            <div className="operations-child-dots">
              {Array.from({ length: children }, (_, index) => <span key={index}>{index + 1}</span>)}
            </div>
          </div>
          <div className="operations-ratio-note">
            <p>{pair(...(note || ['这是配置标准。园所实际排班还需考虑工时、休息与代班。', 'This is a staffing benchmark. Actual rosters also account for hours, breaks, and cover.']))}</p>
            <a href={staffingSource} target="_blank" rel="noreferrer">{pair('儿童家庭厅：人员配置标准', 'Children and Families Agency staffing standards')}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
