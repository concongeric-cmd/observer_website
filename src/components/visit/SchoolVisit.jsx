import { visits } from '../../data/schoolVisits'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import { VisitContext, useVisit } from './VisitContext'
import { prepareVisit } from './visitMedia'
import { TimeBands, SceneJump } from './VisitInsights'
import Icon from './VisitIcon'
import {
  ChapterTitle,
  Figure,
  Gallery,
  CampusPhotos,
  Kicker,
  Next,
  Sources,
  StopLink,
  StopNav,
  VisitDialog,
} from './VisitControls'
import { Facts, Hours, Questions, Credits } from './VisitDetails'
import '../../styles/school-visit.css'

function Opening({ school, directoryPath, open, zoom }) {
  const { visit } = useVisit()
  const { pair, mode } = useLanguage()
  return (
    <section className="visit-hero" id="overview">
      <div className="intro" id="essentials">
        <Link to={directoryPath} className="visit-location inline">
          <Icon name="pin" />
          {pair(...visit.location)}
        </Link>
        <h1>
          {mode !== 'zh' && (
            <span lang="en">
              <span className="fuji">
                {visit.nameLines[0]}
                <svg
                  className="sun"
                  viewBox="0 0 80 80"
                  fill="none"
                  stroke="#de552c"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m15 56 31-6M12 41 52 20M5 29 20 6" />
                </svg>
              </span>
              <br />
              {visit.nameLines[1]}
            </span>
          )}
          {mode !== 'en' && (
            <span
              lang="zh-CN"
              className={mode === 'bilingual' ? 'heading-zh' : 'zh-only'}
            >
              {school.name[0]}
            </span>
          )}
        </h1>
        {school.country === 'japan' ? (
          <div className="native" lang="ja">
            {school.original}
          </div>
        ) : (
          <div className="visit-affiliation">{pair(...visit.introLabel)}</div>
        )}
        <p className="lead">{pair(...visit.lead)}</p>
        <div className="actions">
          <StopLink className="btn" to="campus">
            {pair('开始参访', 'Start visit')}
            <Icon name="down" />
          </StopLink>
          <button className="link" onClick={() => open('facts')}>
            <Icon name="info" />
            {pair('园所资料', 'School facts')}
          </button>
        </div>
      </div>
      <Gallery zoom={zoom} />
    </section>
  )
}
function Campus({ zoom, chooseScene }) {
  const { visit, groups, photoUrl } = useVisit()
  const { pair } = useLanguage()
  const [selected, setSelected] = useState(0)
  const place = visit.places[selected]
  return (
    <section className="chapter" id="campus">
      <ChapterTitle n={1} />
      <div className="split" id="campus-view">
        <div className="campus-media">
          <CampusPhotos key={place.id} ids={groups[place.id]} zoom={zoom} />
        </div>
        <div className="places">
          {visit.places.map(({ title, description, media }, i) => (
            <div
              className={'place' + (selected === i ? ' chosen' : '')}
              key={media}
            >
              <button
                className="row"
                onClick={() => {
                  setSelected(i)
                  if (window.matchMedia('(max-width:740px)').matches)
                    document
                      .getElementById('campus-view')
                      .scrollIntoView({ block: 'nearest' })
                }}
                aria-pressed={selected === i}
              >
                <span className="num">0{i + 1}</span>
                <strong>{pair(...title)}</strong>
                <Icon name="plus" />
              </button>
              {selected === i && <p>{pair(...description)}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="topics">
        <div>
          {photoUrl && (
            <a
              className="link official-gallery"
              href={photoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="map" />
              {pair('查看园方校园照片', 'View the school’s campus photos')}
              <Icon name="out" />
            </a>
          )}
          <Sources
            ids={place.sourceIds.filter(
              (id) => visit.sources[id].url !== photoUrl,
            )}
          />
          <SceneJump id={place.sceneId} chooseScene={chooseScene} />
        </div>
        <Next n={2} />
      </div>
    </section>
  )
}
function Day({ open, zoom, chooseScene }) {
  const { visit, forRow } = useVisit()
  const { pair } = useLanguage()
  const [selected, setSelected] = useState(0)
  const moment = visit.schedule[selected]
  return (
    <section className="chapter" id="day">
      <ChapterTitle n={2} />
      <TimeBands />
      <div className="split time">
        <div>
          <div className="slots">
            {visit.schedule.map((item, j) => (
              <button
                key={item.id}
                className={j === selected ? 'current' : ''}
                aria-pressed={j === selected}
                onClick={() => setSelected(j)}
              >
                {item.start ? (
                  <time>{item.start}</time>
                ) : (
                  <span className="flex-time">
                    {pair('时间未列明', 'Time not listed')}
                  </span>
                )}
                <i />
                {pair(...item.title)}
              </button>
            ))}
          </div>
          <button className="link smallLink" onClick={() => open('hours')}>
            <Icon name="clock" />
            {pair('查看完整作息与托管安排', 'Full timetable and care options')}
            <Icon name="right" />
          </button>
          <div className="detailsline">
            <p className="note">{pair(...visit.session.note)}</p>
          </div>
        </div>
        <div aria-live="polite">
          <Figure id={forRow('schedule', moment)} zoom={zoom} />
          <h3>
            {moment.start && (
              <>
                {moment.start}
                {moment.end && '–' + moment.end} &nbsp;{' '}
              </>
            )}
            {pair(...moment.title)}
          </h3>
          <p>{pair(...moment.description)}</p>
          <Sources ids={moment.sourceIds} />
          <SceneJump id={moment.sceneId} chooseScene={chooseScene} />
        </div>
      </div>
      <Next n={3} />
    </section>
  )
}
function Scenes({ selected, chooseScene, zoom }) {
  const { visit, forRow } = useVisit()
  const { pair } = useLanguage()
  const scene = visit.scenes.find((s) => s.id === selected)
  return (
    <section className="chapter" id="scenes">
      <ChapterTitle n={3} />
      <div className="switch" id="school-practice">
        {visit.scenes.map((s, j) => (
          <button
            key={s.id}
            onClick={() => chooseScene(s.id)}
            className={s === scene ? 'current' : ''}
            aria-pressed={s === scene}
          >
            <span className="num">0{j + 1}</span>
            {pair(...s.label)}
          </button>
        ))}
      </div>
      <div className="split" aria-live="polite">
        <div>
          <Figure id={forRow('scenes', scene)} zoom={zoom} />
          <p className="note">{pair(...scene.note)}</p>
        </div>
        <div className="sceneText" id="school-policy">
          <h3>{pair(...scene.title)}</h3>
          <dl>
            <dt>{pair('孩子的行动', 'What children do')}</dt>
            <dd>{pair(...scene.children)}</dd>
            <dt>{pair('教师的支持', 'The teacher’s role')}</dt>
            <dd>{pair(...scene.teachers)}</dd>
            <dt>{pair('空间和材料', 'Space & materials')}</dt>
            <dd>{pair(...scene.environment)}</dd>
          </dl>
          <div className="ask">
            <b>{pair('现场追问', 'Ask on a visit')}</b>
            {pair(...scene.question)}
          </div>
          <Sources ids={scene.sourceIds} />
        </div>
      </div>
      <Next n={4} />
    </section>
  )
}
function After({ open }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <section className="chapter" id="after">
      <div className="sectionhead">
        <div>
          <Kicker n={5} />
          <h2>
            {pair(
              '有哪些做法值得带回自己的幼儿园？',
              'What could you try at your school?',
            )}
          </h2>
        </div>
        <div>
          {visit.takeaways.map((item, j) => (
            <div className="thought" key={item[1]}>
              <span className="num">0{j + 1}</span>
              <p>{pair(...item)}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="further row">
        {visit.related.map(({ to, label }, i) => (
          <div key={to}>
            {i === 0 && <p className="small">{pair(...visit.comparePrompt)}</p>}
            <Link
              to={
                to.endsWith('/sector')
                  ? to + '?school=' + visit.schoolId + '#school-policy-example'
                  : to
              }
              target="_blank"
              rel="noopener"
              className="link"
            >
              {pair(...label)}
              <Icon name="out" />
            </Link>
          </div>
        ))}
      </div>
      <div className="policy-context">
        <p>{pair(...visit.policyNote)}</p>
        <Sources ids={visit.policySources} />
      </div>
      <p className="note" id="school-sources">
        {pair(...visit.limitations)}
      </p>
      <div className="visit-actions">
        <button className="link" onClick={() => open('sources')}>
          <Icon name="book" />
          {pair('参考资料与照片来源', 'Sources & photo credits')}
          <Icon name="right" />
        </button>
        <Link
          className="link"
          to="?view=research"
          target="_blank"
          rel="noopener"
        >
          {pair('查看完整研究档案', 'Read full research profile')}
          <Icon name="out" />
        </Link>
      </div>
    </section>
  )
}
export default function SchoolVisit({ school, directoryPath }) {
  const visit = visits[school.id]
  // The shared route scroller may run before this lazy school page mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  const context = useMemo(() => prepareVisit(visit), [visit])
  return (
    <VisitContext.Provider value={context}>
      <VisitBody school={school} directoryPath={directoryPath} />
    </VisitContext.Provider>
  )
}
function VisitBody({ school, directoryPath }) {
  const { visit } = useVisit()
  const { pair, text } = useLanguage()
  const [panel, open] = useState(null)
  const [params] = useSearchParams()
  const [scene, chooseScene] = useState(
    () =>
      visit.scenes.find((s) => s.id === params.get('scene'))?.id ||
      visit.scenes[0].id,
  )
  const [image, setImage] = useState(null)
  const zoom = (id) => {
    setImage(id)
    open('gallery')
  }
  const headings = {
    facts: ['园所资料', 'School facts'],
    hours: ['完整作息与托管安排', 'Full timetable and care options'],
    sources: ['来源与图片署名', 'Sources & photo credits'],
    gallery: ['图片浏览', 'School gallery'],
  }
  return (
    <article className="school-visit" data-visit={visit.variant}>
      <Opening
        school={school}
        directoryPath={directoryPath}
        open={open}
        zoom={zoom}
      />
      <StopNav />
      <Campus zoom={zoom} chooseScene={chooseScene} />
      <Day open={open} zoom={zoom} chooseScene={chooseScene} />
      <Scenes selected={scene} chooseScene={chooseScene} zoom={zoom} />
      <Questions open={open} />
      <After open={open} />
      <div className="visit-back">
        <Link className="link" to={directoryPath}>
          <Icon name="left" />
          {pair('返回园所目录', 'Back to directory')}
        </Link>
        <StopLink to="overview" className="link">
          {pair('返回顶部', 'Back to top')} ↑
        </StopLink>
      </div>
      {panel && (
        <VisitDialog
          key={panel}
          title={text(...headings[panel])}
          close={() => open(null)}
          expanded={panel === 'gallery'}
        >
          {panel === 'gallery' && <Gallery start={image} expanded />}
          {panel === 'facts' && <Facts school={school} open={open} />}
          {panel === 'hours' && <Hours withNote />}
          {panel === 'sources' && <Credits />}
        </VisitDialog>
      )}
    </article>
  )
}
