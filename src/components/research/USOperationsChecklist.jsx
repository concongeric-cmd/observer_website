import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router'
import {
  usIndustryTopicPath,
  usIndustryTopics,
} from '../../data/usIndustryReport'
import useLanguage from '../../hooks/useLanguage'
import DetailModalCard from '../common/DetailModalCard'

const progressKey = 'observer-us-operations-checklist'

const chaptersByCategory = {
  licensing: [
    'volume-1-s10',
    'volume-3-s4',
    'volume-3-s5',
    'volume-1-s13',
    'volume-3-s6',
    'volume-3-s14',
  ],
  staffing: [
    'volume-3-s2',
    'volume-3-s3',
    'volume-1-s14',
    'volume-3-s7',
    'volume-3-s8',
    'volume-3-s9',
    'volume-3-s10',
    'volume-3-s11',
    'volume-3-s15',
  ],
  funding: [
    'volume-1-s5',
    'volume-2-s4',
    'volume-2-s5',
    'volume-1-s7',
    'volume-2-s7',
    'volume-2-s11',
    'volume-5-s13',
    'volume-5-s14',
  ],
}
const topicsById = new Map(usIndustryTopics.map((topic) => [topic.id, topic]))

function savedProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey))
    if (Array.isArray(saved)) return new Set(saved)
  } catch {
    // The checklist also works with storage unavailable.
  }
  return new Set()
}

function OperationCard({ profile, number, completed, onToggle }) {
  const { pair, text } = useLanguage()
  const cardId = useId()
  const { id, name, steps, sources, sourceTitles } = profile
  const count = steps.filter((step) => completed.has(id + '/' + step.id)).length
  const related = pair('相关研究', 'Related research')

  return (
    <article className="evidence-operation-card" aria-labelledby={cardId}>
      <header className="evidence-operation-header">
        <span className="evidence-index" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </span>
        <h3 id={cardId}>{pair(...name)}</h3>
        <span className="evidence-operation-progress" role="status">
          <span className="sr-only">
            {text(
              `${name[0]}已完成 ${count} 项，共 ${steps.length} 项`,
              `${name[1]}: ${count} of ${steps.length} complete`,
            )}
          </span>
          <span aria-hidden="true">
            {count}/{steps.length}
          </span>
        </span>
      </header>
      <ul className="evidence-operation-steps">
        {steps.map((step) => {
          const key = id + '/' + step.id
          const stepId = cardId + '-' + step.id
          return (
            <li key={step.id}>
              <label className="evidence-operation-step">
                <input
                  type="checkbox"
                  checked={completed.has(key)}
                  onChange={(event) => onToggle(key, event.target.checked)}
                  aria-labelledby={stepId}
                  aria-describedby={stepId + '-description'}
                />
                <span>
                  <strong id={stepId}>{pair(...step.title)}</strong>
                  <span id={stepId + '-description'}>
                    {pair(...step.description)}
                  </span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <footer className="evidence-operation-footer">
        <span className="eyebrow">{pair('参考资料', 'References')}</span>
        {sources.map((url, index) => (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            {pair(...sourceTitles[index])}
          </a>
        ))}
        <DetailModalCard
          mountOnOpen
          className="evidence-operation-research"
          modalClassName="evidence-operation-research-modal"
          title={pair(...name)}
          eyebrow={related}
          preview={
            <>
              {related} <span aria-hidden="true">→</span>
            </>
          }
        >
          <ul>
            {chaptersByCategory[id].map((chapterId) => {
              const topic = topicsById.get(chapterId)
              return (
                <li key={chapterId}>
                  <Link to={usIndustryTopicPath(topic)}>
                    {pair(...topic.title)} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </DetailModalCard>
      </footer>
    </article>
  )
}

export default function USOperationsChecklist({ profiles }) {
  const [completed, setCompleted] = useState(savedProgress)

  useEffect(() => {
    try {
      localStorage.setItem(progressKey, JSON.stringify([...completed]))
    } catch {
      // Progress remains available for the current visit.
    }
  }, [completed])

  function toggleStep(key, checked) {
    setCompleted((previous) => {
      const next = new Set(previous)
      if (checked) next.add(key)
      else next.delete(key)
      return next
    })
  }

  return (
    <div className="evidence-operations-grid">
      {profiles.map((profile, index) => (
        <OperationCard
          key={profile.id}
          profile={profile}
          number={index + 1}
          completed={completed}
          onToggle={toggleStep}
        />
      ))}
    </div>
  )
}
