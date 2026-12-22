import CountryNavigation from './CountryNavigation'
import DirectoryHeading from '../directory/DirectoryHeading'
import { Link, Outlet, useLocation, useParams } from 'react-router'
import { getCountry } from '../../data/countries'
import { articles, sections } from '../../data/content'
import { schools } from '../../data/schools'
import useLanguage from '../../hooks/useLanguage'
import NotFoundPage from '../../pages/NotFoundPage'
import { companyNames } from '../../data/companyPresentation'
import { usCompanyNames } from '../../data/usCompanyNames'

export default function CountryLayout() {
  const {
    countrySlug,
    schoolId,
    sectionId,
    articleId,
    companyId,
    topicId,
    regionId,
  } = useParams()
  const { pathname, state } = useLocation()
  const country = getCountry(countrySlug)
  const school = schoolId
    ? schools.find(
        (item) => item.id === schoolId && item.country === countrySlug,
      )
    : null
  const article = articles.find((item) => item.id === articleId)
  const companyName = (countrySlug === 'japan' ? companyNames : usCompanyNames)[
    companyId
  ]
  const { pair } = useLanguage()
  if (!country) return <NotFoundPage />

  const base = '/' + country.slug
  const japan = country.slug === 'japan'
  const route = pathname.replace(/\/+$/, '')
  if (route === base || route === base + '/centres')
    return <Outlet context={country} />
  const isResearch = route === base + '/research' || Boolean(topicId)
  const topicParts = topicId?.match(/^volume-(\d+)-s(\d+)$/)
  const researchSection = isResearch
    ? japan && topicParts
      ? topicParts[1] === '1' && ['2', '6', '9'].includes(topicParts[2])
        ? 'types'
        : {
            1: 'sector',
            2: 'sector',
            3: 'operations',
            4: 'curriculum',
            5: 'operations',
            6: 'companies',
            7: 'technology',
            8: 'overview',
          }[topicParts[1]]
      : 'overview'
    : sectionId
  const section = sections.find(([id]) => id === researchSection)
  if (!schoolId && !articleId && !companyId) {
    if (
      !section &&
      !isResearch &&
      !regionId &&
      !['overview', 'regions'].includes(sectionId)
    )
      return <NotFoundPage />

    const search = state?.directorySearch || ''
    const active = section?.[0] || 'overview'
    const title = section?.slice(1, 3) || [
      '全国与地区数据',
      'National & regional data',
    ]
    return (
      <div className="country-layout">
        {isResearch ? (
          <>
            <div className="country-workspace-header">
              <div className="country-workspace-inner">
                <div className="country-breadcrumb">
                  <Link to="/">{pair('首页', 'Home')}</Link>
                  <span aria-hidden="true">/</span>
                  <Link to={base + search}>{pair(...country.name)}</Link>
                  <span aria-hidden="true">/</span>
                  <Link
                    to={base + '/' + active}
                    state={{ directorySearch: search }}
                  >
                    {pair(...title)}
                  </Link>
                </div>
              </div>
            </div>
            <div className="country-visits">
              <CountryNavigation
                key={base + '/' + active}
                country={country}
                search={search}
                active={active}
              />
            </div>
          </>
        ) : (
          <div className="country-visits">
            <DirectoryHeading
              country={country}
              search={search}
              active={active}
            />
          </div>
        )}
        <Outlet context={country} />
      </div>
    )
  }

  const parentId = companyId ? 'companies' : 'operations'
  const parent = sections.find(([id]) => id === parentId)
  return (
    <div className="country-layout country-layout-detail">
      <div className="country-workspace-header">
        <div className="country-workspace-inner">
          <div className="country-breadcrumb">
            <Link to="/">{pair('首页', 'Home')}</Link>
            <span aria-hidden="true">/</span>
            <Link to={base}>{pair(...country.name)}</Link>
            <span aria-hidden="true">/</span>
            <Link to={schoolId ? base : base + '/' + parentId}>
              {schoolId
                ? pair('园所目录', 'School Directory')
                : pair(...parent.slice(1, 3))}
            </Link>
            {school && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{pair(...school.name)}</span>
              </>
            )}
            {article && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{pair(...article.title)}</span>
              </>
            )}
            {companyName && (
              <>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{companyName}</span>
              </>
            )}
          </div>
        </div>
      </div>
      <Outlet context={country} />
    </div>
  )
}
