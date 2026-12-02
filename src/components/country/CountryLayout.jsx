import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router'
import { getCountry } from '../../data/countries'
import { articles, sections, sectionDescriptions } from '../../data/content'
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
  const { pathname } = useLocation()
  const country = getCountry(countrySlug)
  const school = schoolId
    ? schools.find(
        (item) => item.id === schoolId && item.country === countrySlug,
      )
    : null
  const article = articles.find((item) => item.id === articleId)
  const companyName = (countrySlug === 'japan' ? companyNames : usCompanyNames)[companyId]
  const { pair, text, mode } = useLanguage()
  const countryNav = useRef(null)

  useEffect(() => {
    if (countrySlug !== 'united-states') return
    const nav = countryNav.current
    const active = nav?.querySelector('.active')
    if (!active || nav.clientWidth === 0) return
    const viewport = nav.getBoundingClientRect()
    const tab = active.getBoundingClientRect()
    if (tab.right > viewport.right) nav.scrollLeft += tab.right - viewport.right
    else if (tab.left < viewport.left) nav.scrollLeft += tab.left - viewport.left
  }, [countrySlug, pathname, mode])

  if (!country) return <NotFoundPage />

  const base = '/' + country.slug
  const japan = country.slug === 'japan'
  const countrySections = [
    ...sections,
    ['overview', '全国与地区数据', 'National & regional data'],
  ]
  const isDirectory =
    pathname === base || pathname.startsWith(base + '/centres')
  const isArticle = Boolean(articleId)
  const isCompany = Boolean(companyId)
  const isResearch =
    Boolean(topicId || regionId) ||
    pathname.startsWith(base + '/research') ||
    ['overview', 'regions'].includes(sectionId)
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
    : null
  const activeSection = countrySections.find(
    ([id]) =>
      id !== 'centres' &&
      (pathname.startsWith(`${base}/${id}`) || id === researchSection),
  )
  const pageSection = isDirectory
    ? null
    : countrySections.find(([id]) => id === sectionId) || activeSection
  const isDataTab = ['overview', 'regions'].includes(sectionId) || Boolean(regionId)
  const title = isDirectory ? country.title : pageSection?.slice(1, 3)
  const description = isDirectory
    ? country.description
    : isDataTab
      ? japan
        ? ['查看全国保育趋势并比较各都道府县。', 'Explore national childcare trends and compare Japan’s prefectures.']
        : ['查看美国全国托育趋势并比较各州与华盛顿特区。', 'Explore U.S. child care trends and compare the states and Washington, DC.']
      : sectionDescriptions[sectionId] || pageSection?.slice(3, 5)

  return (
    <div
      className={
        'country-layout' +
        (isDirectory && !school ? ' country-layout-directory' : '') +
        (school || isArticle || isCompany
          ? ' country-layout-detail'
          : '')
      }
    >
      <div className="country-workspace-header">
        <div className="country-workspace-inner">
          <div className="country-breadcrumb">
            <Link to="/">{pair('首页', 'Home')}</Link>
            <span aria-hidden="true">/</span>
            <Link to={base}>{pair(...country.name)}</Link>
            {(isDirectory || activeSection || school || isArticle) && (
              <>
                <span aria-hidden="true">/</span>
                {isDirectory ? (
                  school ? (
                    <Link to={base}>
                      {pair('园所目录', 'School Directory')}
                    </Link>
                  ) : (
                    <span aria-current="page">
                      {pair('园所目录', 'School Directory')}
                    </span>
                  )
                ) : (
                  <Link to={base + '/' + (activeSection?.[0] || 'operations')}>
                    {pair(
                      ...(activeSection?.slice(1, 3) || [
                        '经营与管理',
                        'Operations & management',
                      ]),
                    )}
                  </Link>
                )}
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
              </>
            )}
          </div>

          {!school && !isArticle && !isCompany && (!isResearch || isDataTab) && (
            <div className="country-workspace-intro">
              <div className="country-workspace-title">
                <p className="eyebrow">
                  {pair(
                    `${country.name[0]} · ${isDirectory ? '园所目录' : pageSection?.[1] || ''}`,
                    `${country.code} · ${isDirectory ? 'SCHOOL DIRECTORY' : pageSection?.[2]?.toUpperCase() || ''}`,
                  )}
                </p>
                <h1>{pair(...(title || country.title))}</h1>
                <p className="country-workspace-description">
                  {pair(...(description || country.description))}
                </p>
              </div>
              <Link
                className="country-switch"
                to={country.slug === 'japan' ? '/united-states' : '/japan'}
              >
                {pair(
                  country.slug === 'japan'
                    ? '切换至美国幼教 →'
                    : '切换至日本幼教 →',
                  country.slug === 'japan'
                    ? 'Switch to United States →'
                    : 'Switch to Japan →',
                )}
              </Link>
            </div>
          )}
        </div>
      </div>
      <nav className="country-nav" aria-label={text('国家栏目', 'Country topics')} ref={countryNav}>
        <NavLink
          to={base}
          end
          className={({ isActive }) =>
            isActive || pathname.startsWith(base + '/centres') ? 'active' : ''
          }
        >
          {pair('园所目录', 'School directory')}
        </NavLink>
        {countrySections
          .filter(([id]) => id !== 'centres')
          .map(([id, zh, en]) => (
            <NavLink
              to={base + '/' + id}
              key={id}
              className={({ isActive }) =>
                isActive || researchSection === id ? 'active' : ''
              }
            >
              {pair(zh, en)}
            </NavLink>
          ))}
      </nav>
      <Outlet context={country} />
    </div>
  )
}
