import { Link } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import { japanResearchIndex } from '../../data/japanResearchIndex'
import { researchPath } from '../../data/researchPath'
export default function JapanCurriculumReading() {
  const { pair } = useLanguage()
  const chapters = japanResearchIndex.filter((t) => t.volume === 4)
  const groups = [
    [
      ['课程目标与学习领域', 'Curriculum goals and learning areas'],
      [1, 3, 4, 13],
    ],
    [
      ['从婴儿期到入小学', 'From infancy to primary school'],
      [5, 6, 7, 14],
    ],
    [
      ['游戏、自然与日常生活', 'Play, nature and daily routines'],
      [2, 10, 11, 12],
    ],
    [
      ['观察、记录与家园沟通', 'Observation, documentation and families'],
      [8, 9, 15, 16],
    ],
  ]
  return (
    <section className="topic-reading">
      <h2>{pair('延伸阅读', 'Further reading')}</h2>
      {groups.map(([heading, numbers]) => (
        <details key={heading[1]}>
          <summary>
            {pair(...heading)} <small>{numbers.length}</small>
          </summary>
          {numbers
            .map((n) => chapters.find((c) => c.number === n))
            .filter(Boolean)
            .map((t) => (
              <Link key={t.id} to={researchPath(t)}>
                <span>4.{t.number}</span>
                {pair(...t.title)}
                <span>→</span>
              </Link>
            ))}
        </details>
      ))}
      <Link className="guide-link" to="/japan/overview?view=library&volume=4">
        {pair('浏览课程研究目录', 'Browse the curriculum volume')} →
      </Link>
    </section>
  )
}
