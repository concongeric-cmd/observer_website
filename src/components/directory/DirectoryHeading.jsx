import { Link } from 'react-router'
import { sections, sectionDescriptions } from '../../data/content'
import useLanguage from '../../hooks/useLanguage'
import DirectoryLandscape from './DirectoryLandscape'
import CountryNavigation from '../country/CountryNavigation'

export default function DirectoryHeading({
  country,
  search,
  active = 'centres',
}) {
  const { pair } = useLanguage()
  const japan = country.slug === 'japan'
  const section = sections.find(([id]) => id === active)
  let title, description
  if (active === 'centres') {
    title = japan
      ? ['走进日本幼儿园', 'Preschools in Japan']
      : ['走进美国幼儿园', 'Preschools in the U.S.']
    description = [
      '跟着孩子走进教室，看看他们如何游戏、学习，老师又如何安排一天的活动。',
      'Step inside a classroom, follow a child’s day and see how teachers guide play and learning.',
    ]
  } else if (active === 'overview') {
    title = japan
      ? ['日本幼教数据', 'Early education in Japan']
      : ['美国幼教数据', 'Early education in the U.S.']
    description = japan
      ? [
          '查看全国保育趋势并比较各都道府县。',
          'Explore national childcare trends and compare Japan’s prefectures.',
        ]
      : [
          '查看全美托育趋势，比较各州和华盛顿特区。',
          'Explore national child care trends and compare U.S. states and Washington, DC.',
        ]
  } else {
    title = section.slice(1, 3)
    description = sectionDescriptions[active] || section.slice(3, 5)
  }
  return (
    <>
      <header className="country-mast" data-section={active}>
        <div>
          <div className="country-trail">
            <Link to="/">{pair('首页', 'Home')}</Link>
            <span aria-hidden="true">/</span>
            {pair(...country.name)}
          </div>
          <h1>{pair(...title)}</h1>
          <p>{pair(...description)}</p>
        </div>
        <DirectoryLandscape japan={japan} />
      </header>
      <CountryNavigation
        key={country.slug + '/' + active}
        country={country}
        search={search}
        active={active}
      />
    </>
  )
}
