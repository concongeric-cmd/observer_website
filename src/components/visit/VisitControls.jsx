import { pagePhoto } from './visitPhotos'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import useLanguage from '../../hooks/useLanguage'
import Icon from './VisitIcon'
import { useVisit } from './VisitContext'

const number = (n) => String(n).padStart(2, '0')
export function StopLink({ to, children, ...props }) {
  const location = useLocation()
  return (
    <Link
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        if (location.hash === '#' + to)
          document.getElementById(to)?.scrollIntoView()
      }}
      to={{ hash: '#' + to }}
      state={location.state}
    >
      {children}
    </Link>
  )
}
export function StopNav() {
  const { visit } = useVisit()
  const { text, pair, mode } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState(visit.stops[0].id)
  const [status, setStatus] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    const nav = ref.current
    const chapters = visit.stops.map(({ id }) => document.getElementById(id))
    function track() {
      const y = nav.offsetHeight + 90
      const current = chapters
        .filter((section) => section.getBoundingClientRect().top <= y)
        .at(-1)
      const last = chapters.at(-1)
      const atEnd =
        last.getBoundingClientRect().bottom <= window.innerHeight + 10
      setActive(atEnd ? last.id : (current || chapters[0]).id)
    }
    track()
    const observer = new ResizeObserver(track)
    observer.observe(nav.parentElement)
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [visit])
  useEffect(() => {
    const el = ref.current.querySelector('[aria-current]')
    const strip = el.parentElement
    strip.scrollLeft +=
      el.getBoundingClientRect().left -
      strip.getBoundingClientRect().left +
      (el.offsetWidth - strip.clientWidth) / 2
  }, [active, mode])
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 2300)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    const url = new URL(window.location.href)
    url.hash = active
    try {
      await navigator.clipboard.writeText(url.href)
      setStatus(text('已复制链接', 'Stop link copied'))
    } catch {
      window.prompt(text('复制参访链接', 'Copy this stop link'), url.href)
    }
  }
  const current = visit.stops.findIndex((s) => s.id === active)
  function jump(index) {
    const dest = visit.stops[index]
    if (!dest) return
    if (location.hash === '#' + dest.id)
      document.getElementById(dest.id).scrollIntoView()
    else navigate({ hash: '#' + dest.id }, { state: location.state })
  }
  return (
    <div ref={ref} className="stopbar row pad">
      <div className="mobileStops">
        <button
          aria-label={text('上一站', 'Previous stop')}
          disabled={current === 0}
          onClick={() => jump(current - 1)}
        >
          <Icon name="left" />
        </button>
        <label>
          <Icon name={visit.stops[current].icon} />
          {pair(...visit.stops[current].label)}
          <span>⌄</span>
          <select
            value={active}
            aria-label={text('选择参访站点', 'Choose visit stop')}
            onChange={(e) => jump(e.target.selectedIndex)}
          >
            {visit.stops.map((s, i) => (
              <option value={s.id} key={s.id}>
                {i === 0 ? '' : number(i) + ' · '}
                {text(...s.label)}
              </option>
            ))}
          </select>
        </label>
        <button
          aria-label={text('下一站', 'Next stop')}
          disabled={current === visit.stops.length - 1}
          onClick={() => jump(current + 1)}
        >
          <Icon name="right" />
        </button>
      </div>
      <nav className="stops" aria-label={text('参访目录', 'Visit stops')}>
        {visit.stops.map(({ id, icon, label }) => (
          <StopLink
            key={id}
            className={'jump' + (id === active ? ' active' : '')}
            to={id}
            aria-current={id === active ? 'location' : undefined}
          >
            <Icon name={icon} />
            {pair(...label)}
          </StopLink>
        ))}
      </nav>
      <button
        className="share"
        onClick={copy}
        aria-label={text('复制当前站链接', 'Copy link to this stop')}
        title={text('复制当前站链接', 'Copy link to this stop')}
      >
        <Icon name="link" />
      </button>
      {status && (
        <div role="status" className="copy-note">
          {status}
        </div>
      )}
    </div>
  )
}
export function Round({ label, icon, onClick, styleName = '' }) {
  const { text } = useLanguage()
  return (
    <button
      className={'round ' + styleName}
      onClick={onClick}
      aria-label={text(...label)}
      title={text(...label)}
    >
      <Icon name={icon} />
    </button>
  )
}
export function VisitDialog({ title, close, children, expanded = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  const closeButton = (
    <Round
      icon="close"
      label={['关闭', 'Close']}
      onClick={close}
      styleName={expanded ? 'zoom' : 'dark'}
    />
  )
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={expanded ? 'lightbox' : ''}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      {expanded ? (
        <>
          {children}
          {closeButton}
        </>
      ) : (
        <>
          <div className="modalHead row">
            <h3>{title}</h3>
            {closeButton}
          </div>
          <div className="modalBody">{children}</div>
        </>
      )}
    </dialog>
  )
}
function PhotoStrip({ ids, index, onPick, expanded = false }) {
  const { text } = useLanguage()
  const { visitMedia } = useVisit()
  const strip = useRef(null)
  useEffect(() => {
    const rail = strip.current
    const selected = rail?.children[index]
    if (!selected) return
    const left = selected.offsetLeft
    if (
      left < rail.scrollLeft ||
      left + selected.offsetWidth > rail.scrollLeft + rail.clientWidth
    )
      rail.scrollLeft = left - (rail.clientWidth - selected.offsetWidth) / 2
  }, [index])
  if (ids.length < 2) return null
  return (
    <div
      ref={strip}
      className={'photo-strip' + (expanded ? ' in-gallery' : '')}
      role="group"
      aria-label={text('选择图片', 'Choose an image')}
    >
      {ids.map((id, i) => {
        const item = visitMedia[id]
        const title = text(...item.caption)
        return (
          <button
            key={id}
            type="button"
            aria-label={number(i + 1) + ' · ' + title}
            title={title}
            aria-pressed={index === i}
            onKeyDown={(event) => {
              if (
                !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
              )
                return
              event.stopPropagation()
              event.preventDefault()
              const pos =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? ids.length - 1
                    : (i + (event.key === 'ArrowLeft' ? -1 : 1) + ids.length) %
                      ids.length
              onPick(pos)
              strip.current.children[pos].focus({ preventScroll: true })
            }}
            tabIndex={index === i ? 0 : -1}
            onClick={() => onPick(i)}
          >
            <img
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              alt=""
              src={item.thumb || item.url}
            />
          </button>
        )
      })}
    </div>
  )
}
export function CampusPhotos({ ids, zoom }) {
  const [index, selectPhoto] = useState(0)
  return (
    <>
      <div aria-live="polite">
        <Figure id={ids[index]} zoom={zoom} />
      </div>
      <PhotoStrip ids={ids} index={index} onPick={selectPhoto} />
    </>
  )
}
export function Gallery({ start, expanded = false, zoom }) {
  const { pair, text } = useLanguage()
  const { gallery, visitMedia, photoIndex } = useVisit()
  const ids = expanded ? photoIndex : gallery
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      ids.findIndex(
        (k) => visitMedia[k].url === visitMedia[start || gallery[0]].url,
      ),
    ),
  )
  const id = ids[index]
  const item = visitMedia[id]
  const change = (delta) =>
    setIndex((prev) => (prev + delta + ids.length) % ids.length)
  return (
    <div
      className={expanded ? 'zoomGallery' : 'heroPic'}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') change(-1)
        if (e.key === 'ArrowRight') change(1)
      }}
    >
      <img
        {...(expanded ? { src: item.url } : pagePhoto(item, true))}
        alt={text(...item.caption)}
        fetchPriority="high"
        className={item.type === 'school' ? 'school-photo' : undefined}
      />
      {!expanded && (
        <button
          type="button"
          className="open-gallery inline"
          onClick={() => zoom(id)}
        >
          <Icon name="expand" />
          {pair(
            '查看全部 ' + photoIndex.length + ' 张',
            'View all ' + photoIndex.length + ' images',
          )}
        </button>
      )}
      <div className="photobar row">
        <div className="inline" aria-live="polite">
          <span className="paging inline">
            {number(index + 1)} / {number(ids.length)}
          </span>
          <span className="phototitle">{pair(...item.caption)}</span>
        </div>
        <div className="inline">
          <Round
            icon="left"
            label={['上一张', 'Previous image']}
            onClick={() => change(-1)}
          />
          <Round
            icon="right"
            label={['下一张', 'Next image']}
            onClick={() => change(1)}
          />
        </div>
      </div>
      {expanded && (
        <PhotoStrip ids={ids} index={index} onPick={setIndex} expanded />
      )}
    </div>
  )
}
export function Figure({ id, zoom }) {
  const { visitMedia, gallery } = useVisit()
  const { pair, text } = useLanguage()
  const item = visitMedia[id]
  return (
    <figure>
      <button
        className="frame"
        onClick={() => zoom(id)}
        aria-label={
          text('放大图片', 'Enlarge image') + ' · ' + text(...item.caption)
        }
      >
        <img
          loading="lazy"
          decoding="async"
          {...pagePhoto(item, id === gallery[0])}
          alt={text(...item.caption)}
        />
        <span className="round zoom">
          <Icon name="expand" />
        </span>
      </button>
      <figcaption>
        <span>{pair(...item.caption)}</span>
        <a
          className="source"
          href={item.source}
          target="_blank"
          rel="noreferrer"
        >
          {item.type === 'archive'
            ? item.credit
            : item.type === 'diagram'
              ? pair('示意图依据', 'Diagram source')
              : pair('园方照片', 'School photo')}
          <Icon name="out" />
        </a>
      </figcaption>
    </figure>
  )
}
export function Sources({ ids }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <div className="cites">
      {ids.map((id) => {
        const source = visit.sources[id]
        return (
          <a
            className="source"
            href={source.url}
            key={id}
            target="_blank"
            rel="noreferrer"
          >
            {pair(...source.title)} <Icon name="out" />
          </a>
        )
      })}
    </div>
  )
}
export function Kicker({ n }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  return (
    <div className="visit-kicker">
      {number(n)} &nbsp; / &nbsp; {pair(...visit.stops[n].label)}
    </div>
  )
}
export function ChapterTitle({ n }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  const { title, intro } = visit.chapters[n - 1]
  return (
    <div className="sectionhead">
      <div>
        <Kicker n={n} />
        <h2>{pair(...title)}</h2>
      </div>
      <p>{pair(...intro)}</p>
    </div>
  )
}
export function Next({ n }) {
  const { visit } = useVisit()
  const { pair } = useLanguage()
  const { id, label } = visit.stops[n]
  return (
    <div className="next">
      <StopLink className="link" to={id}>
        {pair('下一站 · ' + label[0], 'Next · ' + label[1])}{' '}
        <Icon name="right" />
      </StopLink>
    </div>
  )
}
