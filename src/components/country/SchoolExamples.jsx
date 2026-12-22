import { sceneLearning } from '../../data/curriculumGuide'
import { useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { schools } from '../../data/schools'
import { visits } from '../../data/schoolVisits'
import { prepareVisit } from '../visit/visitMedia'
import useLanguage from '../../hooks/useLanguage'
import useCountry from '../../hooks/useCountry'

const takeaways = {
  'fuji-kindergarten': [
    '把接送时间标在作息表上。哪些时段需要另外付费？',
    'Mark drop-off and pickup on the timetable. Which parts of the day would cost extra?',
  ],
  'wako-kindergarten': [
    '先把需要的托管时段加到学费里，再核对居住地的补贴。',
    'Add the care hours you need to the school fees, then check which local subsidies apply.',
  ],
  'ochanomizu-kindergarten': [
    '参观时可以问，哪些成人每天负责带班？哪些人来实习？',
    'On a visit, ask which adults teach the class every day and which are there on placement.',
  ],
  'bing-nursery-school': [
    '家长同意研究后，孩子还有哪些选择？',
    'Even with a parent’s permission, the child still gets to choose each time.',
  ],
  'boulder-journey-school': [
    '先找到孩子所属的班级，再比较天数相同的学费。',
    'Find the child’s program first, then compare fees for the same number of days.',
  ],
  'greenspring-montessori': [
    '先找到儿童之家的学费，再单独核对课后照护的费用。',
    'Start with the Children’s House tuition and check the price of after-school care separately.',
  ],
}
const policyHeadings = {
  'fuji-kindergarten': [
    '正常上课与延时托管',
    'How does paid care differ from the school day?',
  ],
  'wako-kindergarten': [
    '托管费包含在学费中吗？',
    'Is extra care included in school fees?',
  ],
  'ochanomizu-kindergarten': [
    '谁是正式教师？',
    'Who counts as teaching staff?',
  ],
  'bing-nursery-school': [
    '孩子可以拒绝参加研究吗？',
    'Can a child decline a research activity?',
  ],
  'boulder-journey-school': ['如何理解学费表？', 'Which tuition rate applies?'],
  'greenspring-montessori': [
    '各学段的费用相同吗？',
    'Do all programs use the same fee schedule?',
  ],
}
export default function SchoolExamples({ policy = false }) {
  const { slug } = useCountry()
  const { pair, text } = useLanguage()
  const { hash, state, search } = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(search)
  const list = schools.filter((s) => s.country === slug && visits[s.id])
  const school = list.find((s) => s.id === params.get('school')) || list[0]
  const visit = visits[school.id]
  const prepared = useMemo(() => prepareVisit(visit), [visit])
  const sceneId = params.get('scene')
  function showExample(schoolId, sceneId) {
    const next = new URLSearchParams(params)
    next.set('school', schoolId)
    if (sceneId) next.set('scene', sceneId)
    else next.delete('scene')
    navigate({ search: next.toString(), hash }, { replace: true, state })
  }
  const scene = visit.scenes.find((s) => s.id === sceneId) || visit.scenes[0]
  const photo =
    prepared.visitMedia[
      policy ? prepared.gallery[0] : prepared.forRow('scenes', scene)
    ]
  const title = policy
    ? policyHeadings[school.id] || visit.institutionType
    : scene.title
  const ref = useRef(null)
  const id = policy ? 'school-policy-example' : 'school-activity'
  useEffect(() => {
    if (hash === '#' + id) ref.current?.scrollIntoView({ behavior: 'instant' })
  }, [hash, id])
  return (
    <section className="school-examples" id={id} ref={ref}>
      <div className="guide-kicker">
        {policy
          ? pair('政策如何影响家庭', 'What this means for families')
          : pair('走进课堂', 'Inside the classroom')}
      </div>
      {!policy && (
        <>
          <h2>{pair('三所园怎样安排学习？', 'How do three schools teach?')}</h2>
          <p>
            {pair(
              '切换园所和活动，比较孩子的选择、教师的引导和使用的材料。学习重点是我们根据园方资料作出的解读。',
              'Choose a school and a classroom moment. Compare what children choose, the materials they use and when teachers step in. The learning focus is our interpretation of the school’s account.',
            )}
          </p>
        </>
      )}
      <div
        className="example-select"
        role="group"
        aria-label={text('选择园所', 'Choose a school')}
      >
        {list.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === school.id}
            onClick={() => showExample(s.id)}
          >
            {pair(...s.name)}
          </button>
        ))}
      </div>
      <div className="example-layout">
        <figure>
          <img
            src={photo.url}
            srcSet={photo.srcSet}
            sizes="(max-width: 800px) 90vw, (max-width: 1740px) 42vw, 740px"
            loading={policy ? 'eager' : 'lazy'}
            alt={text(...photo.caption)}
            decoding="async"
          />
          <figcaption>{pair(...photo.caption)}</figcaption>
        </figure>
        <div>
          <span className="example-type">
            {policy
              ? pair(...visit.institutionType)
              : pair(...school.approachLabel)}{' '}
            {!policy &&
              '0' +
                (visit.scenes.indexOf(scene) + 1) +
                ' / 0' +
                visit.scenes.length}
          </span>
          <div aria-live="polite">
            <h2>{pair(...title)}</h2>
            {policy ? (
              <>
                <p>{pair(...visit.policyNote)}</p>
                {takeaways[school.id] && (
                  <p className="example-question">
                    {pair(...takeaways[school.id])}
                  </p>
                )}
              </>
            ) : (
              <>
                {sceneLearning[school.id]?.[scene.id] && (
                  <p className="course-focus">
                    <strong>{pair('学习重点', 'Learning focus')}</strong>
                    {pair(...sceneLearning[school.id][scene.id])}
                  </p>
                )}
                <p>{pair(...scene.children)}</p>
                <p>{pair(...scene.teachers)}</p>
                <p className="example-question">{pair(...scene.question)}</p>
              </>
            )}
          </div>
          {!policy && (
            <div
              className="story-scenes"
              role="group"
              aria-label={text('选择教学场景', 'Choose a classroom moment')}
            >
              {visit.scenes.map((item, i) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={scene === item}
                  onClick={() => showExample(school.id, item.id)}
                >
                  <small>0{i + 1}</small>
                  {pair(...item.label)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
