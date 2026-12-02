import useLanguage from '../../hooks/useLanguage'
import ResearchNavigation from './ResearchNavigation'

export default function NationalDataHeader({ navigation } = {}) {
  const { pair } = useLanguage()
  return (
    <header className="national-data-header">
      <div className="section-heading country-tab-heading">
        <div>
          <span className="eyebrow">{pair('从全国到地方', 'THE BIG PICTURE, LOCAL DETAIL')}</span>
          <h2>{pair('全国与地区数据', 'National & Regional Data')}</h2>
        </div>
      </div>
      {navigation ?? <ResearchNavigation />}
    </header>
  )
}
