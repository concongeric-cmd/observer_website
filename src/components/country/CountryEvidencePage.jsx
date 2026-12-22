import { lazy } from 'react'
import { countryResearch, researchSources } from '../../data/countryResearch'
import useCountry from '../../hooks/useCountry'
import useLanguage from '../../hooks/useLanguage'
import MissingData from '../common/MissingData'

const PolicyGuide = lazy(() => import('./PolicyGuide'))
const USSectorDashboard = lazy(() => import('../research/USSectorDashboard'))
const USOperationsChecklist = lazy(
  () => import('../research/USOperationsChecklist'),
)

const evidenceHeadings = {
  operations: {
    eyebrow: ['园所的一日如何运转', 'WHAT KEEPS A CENTRE RUNNING'],
    title: ['运营与管理', 'Operations & Management'],
  },
  technology: {
    eyebrow: ['看见园所背后的工具', 'THE TOOLS BEHIND THE DAY'],
    title: ['技术与服务', 'Technology & Services'],
  },
}

function EvidenceHeading({ heading, titleVisible = true, note }) {
  const { pair } = useLanguage()

  return (
    <header className="section-heading country-tab-heading">
      <div>
        <span className="eyebrow">{pair(...heading.eyebrow)}</span>
        {titleVisible && <h2>{pair(...heading.title)}</h2>}
      </div>
      {note && <small>{note}</small>}
    </header>
  )
}

function SourceList({ sources, pair }) {
  const availableSources = (sources || [])
    .map((source) =>
      typeof source === 'string' ? researchSources[source] : source,
    )
    .filter((source) => source?.url)
  return (
    <div className="detail-modal-references">
      <h3>{pair('参考资料：', 'References:')}</h3>
      {availableSources.length ? (
        <div className="evidence-sources">
          {availableSources.map((item) => (
            <a href={item.url} target="_blank" rel="noreferrer" key={item.url}>
              {pair(item.titleZh || item.title, item.titleEn || item.title)} ↗
            </a>
          ))}
        </div>
      ) : (
        <MissingData compact />
      )}
    </div>
  )
}

export default function CountryEvidencePage({
  sectionId,
  showPageHeading = false,
  researchContent,
}) {
  const country = useCountry()
  const { pair } = useLanguage()
  const section = countryResearch[country.slug]?.[sectionId] || {}

  if (sectionId === 'sector') {
    return (
      <section className="country-topic-content company-page research-page research-section sector-dashboard country-guide">
        <PolicyGuide blocks={section.blocks}>
          <USSectorDashboard />
          <section className="policy-questions">
            <h2>{pair('如何理解这些政策？', 'How do these policies work?')}</h2>
            {section.blocks.map((block) => (
              <details key={block.title[1]} open={block === section.blocks[0]}>
                <summary>{pair(...block.title)}</summary>
                <p>{pair(...block.text)}</p>
              </details>
            ))}
          </section>
          {researchContent}
        </PolicyGuide>
      </section>
    )
  }

  if (sectionId === 'operations' && country.slug === 'united-states') {
    return (
      <section className="country-topic-content evidence-page evidence-operations">
        <EvidenceHeading
          heading={evidenceHeadings.operations}
          titleVisible={showPageHeading}
          note={pair(
            '进度保存在此浏览器中。',
            'Progress is saved in this browser.',
          )}
        />
        <USOperationsChecklist profiles={section.profiles} />
      </section>
    )
  }

  return (
    <section className="country-topic-content evidence-page evidence-profiles">
      {showPageHeading && evidenceHeadings[sectionId] && (
        <EvidenceHeading heading={evidenceHeadings[sectionId]} />
      )}
      <div className="evidence-rows">
        {!section.profiles?.length && <MissingData />}
        {(section.profiles || []).map((profile, index) => (
          <article className="evidence-row evidence-profile" key={profile.name}>
            <span className="evidence-index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="eyebrow">
                {profile.label?.some(Boolean) ? (
                  pair(...profile.label)
                ) : (
                  <MissingData compact />
                )}
              </span>
              <h2>
                {Array.isArray(profile.name)
                  ? pair(...profile.name)
                  : profile.name || <MissingData compact />}
              </h2>
              <p>
                {profile.body?.some(Boolean) ? (
                  pair(...profile.body)
                ) : (
                  <MissingData />
                )}
              </p>
              <SourceList
                sources={(profile.sources || []).map((url, sourceIndex) => ({
                  url,
                  title: profile.sourceTitles?.[sourceIndex] || url,
                }))}
                pair={pair}
              />
              <div className="evidence-maintenance">
                <strong>{pair('需持续更新', 'Keep current')}</strong>
                <p>
                  {profile.update?.some(Boolean) ? (
                    pair(...profile.update)
                  ) : (
                    <MissingData />
                  )}
                </p>
                <span>
                  {pair('来源核对', 'Source checked')}:{' '}
                  {profile.checked || <MissingData compact />}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
      {researchContent}
      {section.note && <p className="evidence-note">{pair(...section.note)}</p>}
    </section>
  )
}
