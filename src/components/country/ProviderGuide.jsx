import { useState } from 'react'
import { providerTypeGuides } from '../../data/providerTypeGuides'
import useLanguage from '../../hooks/useLanguage'
import useCountry from '../../hooks/useCountry'
import { prepareVisit } from '../visit/visitMedia'

import { schools } from '../../data/schools'
import { visits } from '../../data/schoolVisits'

export default function ProviderGuide() {
  const { pair, text } = useLanguage()
  const { slug } = useCountry()
  const [index, choose] = useState(0)
  const options = providerTypeGuides[slug]
  const item = options[index]
  const japan = slug === 'japan'
  return (
    <>
      <section className="guide-school-index">
        <span className="guide-kicker">
          {pair('三所园，一起看', 'Three schools side by side')}
        </span>
        <h2>
          {japan
            ? pair(
                '同是幼稚园，谁在办学？',
                'Three kindergartens. Who runs each one?',
              )
            : pair(
                '谁在办学？孩子的一天又是什么样的？',
                'Who runs the school, and what happens inside?',
              )}
        </h2>
        <p>
          {japan
            ? pair(
                '这三所幼稚园有的由大学附设，有的由私立机构运营。看看孩子们各自在做什么。',
                'One of these kindergartens is part of a university. The other two are private. Look at how play unfolds in each place.',
              )
            : pair(
                '大学附属说明园所与大学的关系。蒙台梭利描述教学方式。看看这两种信息分别告诉我们什么。',
                'A university affiliation tells you who the school is connected to. Montessori describes how children learn. Here’s how those distinctions play out in three schools.',
              )}
        </p>
        <div className="school-portraits">
          {schools
            .filter((s) => s.country === slug && visits[s.id])
            .map((s) => {
              const v = visits[s.id],
                media = prepareVisit(v),
                scene = v.scenes[0],
                photo = media.visitMedia[media.forRow('scenes', scene)]
              return (
                <article key={s.id}>
                  <figure>
                    <img
                      src={photo.url}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 800px) 90vw, 29vw"
                      alt={text(...photo.caption)}
                    />
                    <figcaption>{pair(...photo.caption)}</figcaption>
                  </figure>
                  <h3>{pair(...s.name)}</h3>
                  <span>{pair(...v.institutionType)}</span>
                  <p>{pair(...scene.children)}</p>
                  <div className="portrait-operator">
                    <b>{pair('办学方', 'Run by')}</b>
                    {pair(...v.operator)}
                  </div>
                </article>
              )
            })}
        </div>
      </section>
      <section className="guide-provider">
        <div className="provider-explainer">
          <div>
            <span className="guide-kicker">
              {japan
                ? pair('设施类别', 'Facility types')
                : pair('服务场所与项目', 'Settings and programs')}
            </span>
            <h2>
              {japan
                ? pair(
                    '这些机构提供哪些服务？',
                    'What care does each setting offer?',
                  )
                : pair('孩子在哪里接受照护？', 'Where does care take place?')}
            </h2>
            <p>
              {japan
                ? pair(
                    '先了解园所提供什么服务，再看由谁运营。同一类园所的作息和收费也可能不同。',
                    'Start with the service, then check who runs it. Schools in the same category can have different hours and fees.',
                  )
                : pair(
                    '中心和家庭托育说明照护场所。Head Start 和学前班属于项目，同一场所可提供不同的项目。',
                    'A center or a home describes the setting. Head Start and pre-K describe programs. A single setting can offer several programs.',
                  )}
            </p>
          </div>
          <div
            className="guide-options"
            role="group"
            aria-label={text('了解服务类型', 'Explore care options')}
          >
            {options.map((t, i) => (
              <button
                key={t.title[1]}
                type="button"
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <span>0{i + 1}</span>
                {pair(...t.title)}
              </button>
            ))}
          </div>
        </div>
        <div className="provider-answer" aria-live="polite">
          <h3>{pair(...item.title)}</h3>
          <p>{pair(...item.body)}</p>
        </div>
      </section>
    </>
  )
}
