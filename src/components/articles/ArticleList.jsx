import { useState } from 'react'
import { articles } from '../../data/content'
import useLanguage from '../../hooks/useLanguage'
import SectionHeading from '../common/SectionHeading'
import ArticleCard from './ArticleCard'
import { MissingDataPanel } from '../common/MissingData'
import SearchInput from '../common/SearchInput'
import { matchesSearch, searchTerms } from '../../data/search'

export default function ArticleList({ operations = false }) {
  const { pair, text } = useLanguage()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const terms = searchTerms(query)
  const filtered = articles.filter(
    (article) =>
      (topic === 'all' || article.id === topic) &&
      matchesSearch([...article.title, ...article.intro, ...article.category], terms),
  )
  return (
    <section className={'section articles-section' + (operations ? ' operations-articles' : '')} id="articles">
      {!operations && (
        <SectionHeading
          number="02"
          zh="给经营者的实践观察"
          en="Ideas for everyday leadership"
          to="/japan/operations"
        />
      )}
      <div className="article-toolbar">
        <div className="filter-tabs">
          {[
            ['all', '全部', 'All'],
            ['local-demand', '需求与供给', 'Demand'],
            ['team-review', '团队与质量', 'Teams'],
            ['family-journey', '招生与家园', 'Families'],
          ].map(([id, zh, en]) => (
            <button
              className={topic === id ? 'selected' : ''}
              onClick={() => setTopic(id)}
              key={id}
            >
              {pair(zh, en)}
            </button>
          ))}
        </div>
        <label className="search">
          <span>⌕</span>
          <SearchInput
            aria-label={text('搜索样稿', 'Search sample articles')}
            placeholder={text('搜索专题…', 'Search features…')}
            value={query}
            onValueChange={setQuery}
          />
          {query && (
            <button type="button" aria-label={text('清除搜索', 'Clear search')} onClick={() => setQuery('')}>
              ×
            </button>
          )}
        </label>
      </div>
      <div className="article-grid">
        {filtered.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            index={articles.indexOf(article)}
          />
        ))}
      </div>
      {!articles.length ? (
        <MissingDataPanel title={['专题文章', 'Articles']} />
      ) : !filtered.length && (
        <div className="empty-state">
          {pair(
            '没有匹配的样稿，请尝试其他关键词。',
            'No matching samples. Try another search.',
          )}
          <button
            onClick={() => {
              setQuery('')
              setTopic('all')
            }}
          >
            {pair('重置筛选', 'Reset filters')}
          </button>
        </div>
      )}
      <div className="editor-note">
        <span>✳</span>
        {pair(
          '样稿阅读说明：专题包含来源解读与编辑工作框架，不代表已验证的园所成效。',
          'Samples include source interpretation and editorial frameworks, not verified centre outcomes.',
        )}
      </div>
    </section>
  )
}
