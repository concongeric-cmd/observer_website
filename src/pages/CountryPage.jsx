import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router'
import useCountry from '../hooks/useCountry'
import useLanguage from '../hooks/useLanguage'
import DirectoryHeading from '../components/directory/DirectoryHeading'

const SchoolDirectory = lazy(
  () => import('../components/directory/SchoolDirectory'),
)

export default function CountryPage() {
  const country = useCountry()
  const { search } = useLocation()
  const { pair } = useLanguage()
  return (
    <div className="country-visits" key={country.slug}>
      <DirectoryHeading country={country} search={search} />
      <Suspense
        fallback={
          <p role="status">{pair('正在载入园所…', 'Loading schools…')}</p>
        }
      >
        <SchoolDirectory country={country} search={search} />
      </Suspense>
    </div>
  )
}
