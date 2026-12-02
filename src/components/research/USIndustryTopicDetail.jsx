import { Suspense, use } from 'react'
import { Link } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import { USIndustryBlocks, USIndustryReferences } from './USIndustryContent'
import {
  industryChapterSources,
  loadUSIndustryVolume,
  usIndustryTopicPath,
} from '../../data/usIndustryReport'

function TopicReading({ topic }) {
  const { pair } = useLanguage()
  const blocks = use(loadUSIndustryVolume(topic.volume))[topic.id]
  return (
    <>
      <div className="research-page us-tab-evidence-reading">
        <USIndustryBlocks blocks={blocks} />
        <Link className="us-industry-link" to={usIndustryTopicPath(topic)}>
          {pair(
            '在研究目录中打开本章',
            'Open this chapter in the research library',
          )}{' '}
          →
        </Link>
      </div>
      <USIndustryReferences ids={industryChapterSources(blocks)} />
    </>
  )
}

export default function USIndustryTopicDetail({ topic }) {
  const { pair } = useLanguage()
  return (
    <Suspense
      fallback={
        <p role="status">{pair('正在载入章节…', 'Loading chapter…')}</p>
      }
    >
      <TopicReading topic={topic} />
    </Suspense>
  )
}
