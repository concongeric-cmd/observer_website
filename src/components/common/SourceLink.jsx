import { sources } from '../../data/content'
import useLanguage from '../../hooks/useLanguage'

export default function SourceLink({ sourceId }) {
  const source = sources[sourceId]
  const { pair } = useLanguage()
  return (
    <a
      className="source-link"
      href={source.url}
      target="_blank"
      rel="noreferrer"
    >
      {pair(
        `${source.name[0]} · ${source.title[0]}`,
        `${source.name[1]} · ${source.title[1]}`,
      )} ↗
    </a>
  )
}
