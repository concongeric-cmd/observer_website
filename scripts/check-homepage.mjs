import assert from 'node:assert/strict'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { MemoryRouter } from 'react-router'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const { default: LanguageProvider } = await server.ssrLoadModule(
    '/src/context/LanguageProvider.jsx',
  )
  const { schools } = await server.ssrLoadModule('/src/data/schools.js')
  const page = (entry) =>
    React.createElement(
      MemoryRouter,
      { initialEntries: [entry] },
      React.createElement(LanguageProvider, null, React.createElement(App)),
    )
  const render = (entry) => renderToString(page(entry))
  const rows = (html) =>
    [...html.matchAll(/aria-labelledby="home-school-([^"]+)"/g)].map(
      (match) => match[1],
    )
  for (const language of ['en', 'zh', 'bilingual']) {
    globalThis.localStorage = { getItem: () => language, setItem: () => {} }
    const home = render('/')
    assert.equal(home.match(/<h1\b/g)?.length, 1)
    const hero = home.split('class="visit-actions-home"')[1].split('</div>')[0]
    const pilots = home.split('class="pilot-duo"')[1].split('</section>')[0]
    for (const [country, school, en, zh] of [
      [
        'united-states',
        'bing-nursery-school',
        'Visit U.S. Preschools',
        '参访美国幼儿园',
      ],
      [
        'japan',
        'fuji-kindergarten',
        'Visit Japanese Preschools',
        '参访日本幼儿园',
      ],
    ]) {
      const cta = hero.split('href="/' + country + '"')[1].split('</a>')[0]
      if (language !== 'en') assert.ok(cta.includes(zh))
      if (language !== 'zh') assert.ok(cta.includes(en))
      assert.ok(
        pilots.includes('href="/' + country + '/centres/' + school + '"'),
      )
    }
    assert.deepEqual(
      rows(home),
      schools.map((s) => s.id),
    )
    for (const school of schools) {
      const path = '/' + school.country + '/centres/' + school.id
      const { prelude } = await prerender(page(path))
      const visit = await new Response(prelude).text()
      assert.equal(visit.match(/<h1\b/g)?.length, 1, path)
      assert.ok(
        visit.includes('id="overview"') &&
          visit.includes('id="school-sources"'),
        path,
      )
      assert.deepEqual(
        rows(render('/?q=' + encodeURIComponent(school.original))),
        [school.id],
      )
    }
    assert.deepEqual(rows(render('/?country=japan&approach=montessori')), [
      'fuji-kindergarten',
    ])
    assert.deepEqual(rows(render('/?country=united-states&q=fuji')), [])
  }
  console.log(
    'PASS: Homepage country links, both featured visits, all six visit pages, original names, combined filters and empty results in three languages.',
  )
} finally {
  delete globalThis.localStorage
  await server.close()
}
