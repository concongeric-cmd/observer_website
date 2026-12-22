import usSources from '../data/us-industry/sources.json'
import SchoolSources, {
  ReferenceLinks,
} from '../components/country/SchoolSources'
import { providerTypeGuides } from '../data/providerTypeGuides'
import { Link } from 'react-router'
import { schools } from '../data/schools'
import ProviderGuide from '../components/country/ProviderGuide'
import SchoolCard from '../components/directory/SchoolCard'
import {
  getSchoolsByProviderType,
  getVerifiedProviderTypes,
  providerTypes,
} from '../data/providerTypes'
import useCountry from '../hooks/useCountry'
import useLanguage from '../hooks/useLanguage'
export default function ProviderTypesPage({
  showPageHeading = true,
  researchContent,
}) {
  const country = useCountry()
  const { pair } = useLanguage()
  const types = providerTypes.filter((type) =>
    type.countries.includes(country.slug),
  )
  const groups = types
    .map((type) => ({
      type,
      matching: getSchoolsByProviderType(schools, country.slug, type.id),
    }))
    .filter(({ matching }) => showPageHeading || matching.length > 0)
  const unclassified = schools.filter(
    (school) =>
      school.country === country.slug &&
      !getVerifiedProviderTypes(school).length,
  )
  return (
    <div className="provider-types-page">
      <div className="provider-types-content country-guide">
        {showPageHeading && <ProviderGuide />}
        {researchContent}
        <div className="topic-source-stack">
          <h2>{pair('参考资料：', 'References:')}</h2>
          <SchoolSources topic="types" />
          <details className="topic-appendix">
            <summary>
              {pair('机构类型资料', 'Provider type references')}
            </summary>
            {providerTypeGuides[country.slug].map(({ title, source }) => (
              <div className="source-item" key={title[1]}>
                <strong>{pair(...title)}</strong>
                <ReferenceLinks
                  links={[
                    [
                      source[0].includes(' / ')
                        ? pair(...source[0].split(' / '))
                        : source[0],
                      source[1],
                    ],
                  ]}
                />
              </div>
            ))}
            {country.slug === 'united-states' && (
              <>
                <div className="source-item">
                  <strong>
                    {pair(
                      '项目资格与家庭补助',
                      'Eligibility and financial assistance',
                    )}
                  </strong>
                  <ReferenceLinks
                    links={[
                      [
                        pair('托育费用补助', 'ChildCare.gov · Paying for care'),
                        usSources['18'].urls[0],
                      ],
                      [
                        pair(
                          '启蒙计划与早期启蒙计划',
                          'Office of Head Start · Programs',
                        ),
                        usSources['19'].urls[0],
                      ],
                      [
                        pair('州资助的学前教育', 'NIEER · State Pre-K'),
                        usSources['72'].urls[0],
                      ],
                    ]}
                  />
                </div>
                <div className="source-item">
                  <strong>
                    {pair(
                      '2024年全美幼教与托育调查',
                      '2024 National Survey of Early Care and Education',
                    )}
                  </strong>
                  <ReferenceLinks
                    links={[
                      [
                        pair(
                          '托育中心的运营和公共资金',
                          'Center operators and public funding',
                        ),
                        usSources['73'].urls[0],
                      ],
                      [
                        pair(
                          '家庭托育人数、登记人次与服务时间',
                          'Home-based providers, enrollments and hours',
                        ),
                        usSources['75'].urls[0],
                      ],
                    ]}
                  />
                </div>
              </>
            )}
          </details>
          <details className="topic-appendix">
            <summary>
              {pair(
                '查看分类依据与园所资料',
                'School classifications and sources',
              )}
            </summary>
            <span className="guide-kicker">
              {pair('分类依据', 'Classification records')}
            </span>
            {groups.map(({ type, matching }) => (
              <section
                className="provider-type-group"
                id={'provider-' + type.id}
                key={type.id}
              >
                <div className="provider-type-heading">
                  <div>
                    <span className="eyebrow">{pair(...type.dimension)}</span>
                    <h2>{pair(...type.label)}</h2>
                    <p>{pair(...type.description)}</p>
                  </div>
                  <span className="directory-count">
                    {pair(
                      matching.length + ' 所匹配园所',
                      matching.length +
                        (matching.length === 1 ? ' school' : ' schools'),
                    )}
                  </span>
                </div>
                {matching.length ? (
                  <div className="provider-type-matches">
                    {matching.map((school) => {
                      const classification = getVerifiedProviderTypes(
                        school,
                      ).find((verifiedType) => verifiedType.id === type.id)
                      return (
                        <article
                          className="provider-type-match"
                          key={school.id}
                        >
                          <div>
                            <Link
                              to={'/' + country.slug + '/centres/' + school.id}
                            >
                              {pair(...school.name)}
                            </Link>
                            {classification && (
                              <p>{pair(...classification.source.evidence)}</p>
                            )}
                          </div>
                          {classification && (
                            <a
                              href={classification.source.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {pair('原始出处', 'Source')} ↗
                            </a>
                          )}
                        </article>
                      )
                    })}
                  </div>
                ) : (
                  <p className="provider-types-note">
                    {pair(
                      '当前目录暂无已核实的匹配园所；这不代表该国没有此类园所。',
                      'No verified matching schools in this directory yet; this does not mean the type is absent from the country.',
                    )}
                  </p>
                )}
              </section>
            ))}
            {showPageHeading && unclassified.length > 0 && (
              <section className="provider-type-group">
                <div className="provider-type-heading">
                  <div>
                    <span className="eyebrow">CLASSIFICATION PENDING</span>
                    <h2>
                      {pair(
                        '机构类型待核实',
                        'Provider type pending verification',
                      )}
                    </h2>
                    <p>
                      {pair(
                        '这些园所仍可浏览，但未计入上方类型组。不根据名称或教育理念推定正式设施类别。',
                        'These profiles remain available but are excluded from the classified groups above. Formal facility categories are not inferred from school names or educational approaches.',
                      )}
                    </p>
                  </div>
                </div>
                <div className="school-grid">
                  {unclassified.map((school, index) => (
                    <SchoolCard
                      key={school.id}
                      school={school}
                      position={index + 1}
                    />
                  ))}
                </div>
              </section>
            )}
          </details>
        </div>
      </div>
    </div>
  )
}
