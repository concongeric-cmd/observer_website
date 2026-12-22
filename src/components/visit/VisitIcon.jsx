const symbols = {
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.7" />
    </>
  ),
  right: (
    <>
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </>
  ),
  left: (
    <>
      <path d="M20 12H4m7 7-7-7 7-7" />
    </>
  ),
  down: (
    <>
      <path d="M12 3v17m-7-7 7 7 7-7" />
    </>
  ),
  out: (
    <>
      <path d="M5 19 19 5M6 5h13v13" />
    </>
  ),
  expand: (
    <>
      <path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 16v-5m0-3v-.5" />
    </>
  ),
  home: (
    <>
      <path d="m2 10 10-8 10 8m-18-1v12h6v-7h4v7h6V9" />
    </>
  ),
  map: (
    <>
      <path d="M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  book: (
    <>
      <path d="M12 6C9 4 5 4 2 4v15c3 0 7 0 10 2 3-2 7-2 10-2V4c-3 0-7 0-10 2v15" />
    </>
  ),
  chat: (
    <>
      <path d="M20 13V7a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h1v4l5-4h5a3 3 0 0 0 3-3zM8 9h7m-7 4h4" />
    </>
  ),
  notes: (
    <>
      <path d="M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M10 15l1-4 9-9 3 3-9 9z" />
    </>
  ),
  link: (
    <>
      <path
        d="m10 14 4-4m-6 8-1 1a4 4 0 1 1-6-6l5-5a4 4 0 0 1 6 0m4-2 1-1a4 4 0 1 1 6 6l-5 5a4 4 0 0 1-6 0"
        transform="translate(1 1) scale(.9)"
      />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  close: (
    <>
      <path d="M5 5l14 14M5 19 19 5" />
    </>
  ),
}
export default function VisitIcon({ name }) {
  return (
    <svg className="i" aria-hidden="true" viewBox="0 0 24 24">
      {symbols[name]}
    </svg>
  )
}
