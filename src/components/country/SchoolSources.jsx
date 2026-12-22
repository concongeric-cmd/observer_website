import { Link, useLocation } from 'react-router'
import { schools } from '../../data/schools'
import { visits } from '../../data/schoolVisits'
import { prepareVisit } from '../visit/visitMedia'
import useCountry from '../../hooks/useCountry'
import useLanguage from '../../hooks/useLanguage'

export function ReferenceLinks({ links }) {
  const unique = new Map()
  for (const [label, url] of links) {
    if (url && !unique.has(url)) unique.set(url, label)
  }
  return (
    <div className="reference-links">
      {[...unique].map(([url, label]) => (
        <a key={url} href={url} target="_blank" rel="noreferrer">
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export default function SchoolSources({ topic }) {
  const { slug } = useCountry()
  const { pair } = useLanguage()
  const { state } = useLocation()
  const policy = topic === 'sector'
  const classroom = topic === 'curriculum'
  return (
    <details className="topic-appendix school-sources">
      <summary>
        {policy
          ? pair('园所政策与图片来源', 'School policies and photo sources')
          : pair('图片和课堂资料', 'Photo and classroom sources')}
      </summary>
      {schools
        .filter((s) => s.country === slug && visits[s.id])
        .map((s) => {
          const v = visits[s.id]
          const media = prepareVisit(v)
          const path = '/' + slug + '/centres/' + s.id
          const scenes = classroom ? v.scenes : v.scenes.slice(0, 1)
          return (
            <section key={s.id} className="school-source-group">
              <h3>{pair(...s.name)}</h3>
              <div>
                {scenes.map((scene) => {
                  const photo =
                    media.visitMedia[
                      policy ? media.gallery[0] : media.forRow('scenes', scene)
                    ]
                  const ids = policy ? v.policySources : scene.sourceIds
                  const links = ids.map((id) => [
                    pair(...v.sources[id].title),
                    v.sources[id].url,
                  ])
                  return (
                    <div className="source-entry" key={scene.id}>
                      {classroom && <strong>{pair(...scene.title)}</strong>}
                      <div className="source-credit">
                        <a href={photo.source} target="_blank" rel="noreferrer">
                          {pair(...photo.caption)}
                          {photo.credit && <> · {photo.credit}</>}{' '}
                          <span aria-hidden="true">↗</span>
                        </a>
                        {photo.license && (
                          <a
                            href={photo.license}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {pair('图片许可', 'Image license')} ↗
                          </a>
                        )}
                      </div>
                      <ReferenceLinks links={links} />
                      {(policy || classroom) && (
                        <Link
                          className="source-visit"
                          state={{ directorySearch: state?.directorySearch }}
                          to={
                            path +
                            (policy
                              ? '#after'
                              : '?scene=' + scene.id + '#scenes')
                          }
                        >
                          {policy
                            ? pair(
                                '在园所参访中查看政策',
                                'See the policy in the school visit',
                              )
                            : pair(
                                '在园所参访中查看',
                                'See this scene in the visit',
                              )}{' '}
                          →
                        </Link>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
    </details>
  )
}
