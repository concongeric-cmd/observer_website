import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createServer } from 'vite'
import React from 'react'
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
  const { articles, sections, sectionDescriptions } =
    await server.ssrLoadModule('/src/data/content.js')
  const { countries } = await server.ssrLoadModule('/src/data/countries.js')
  const { schools, filterSchools } = await server.ssrLoadModule(
    '/src/data/schools.js',
  )
  const { getVerifiedProviderTypes, getSchoolsByProviderType, providerTypes } =
    await server.ssrLoadModule('/src/data/providerTypes.js')
  const { monthlyUpdates } = await server.ssrLoadModule(
    '/src/data/monthlyUpdates.js',
  )
  const { visits } = await server.ssrLoadModule('/src/data/schoolVisits.js')
  const routes = [
    '/',
    '/monthly',
    '/about',
    ...countries.flatMap((c) => [
      '/' + c.slug,
      '/' + c.slug + '/centres',
      '/' + c.slug + '/overview',
      '/' + c.slug + '/regions',
      '/' + c.slug + '/research',
      ...sections
        .filter((s) => s[0] !== 'centres')
        .map((s) => '/' + c.slug + '/' + s[0]),
    ]),
    ...new Set(schools.map((s) => '/' + s.country + '/regions/' + s.region)),
    ...schools.map((s) => '/' + s.country + '/centres/' + s.id),
    ...articles.map((a) => '/japan/operations/' + a.id),
  ]
  let checked = 0
  for (const language of ['zh', 'en']) {
    globalThis.localStorage = { getItem: () => language, setItem: () => {} }
    const lang = language === 'zh' ? 0 : 1
    const cache = new Map()
    // Wait for route components and research panels before checking headings or links.
    const render = async (entry) => {
      if (cache.has(entry)) return cache.get(entry)
      const { prelude } = await prerender(
        React.createElement(
          MemoryRouter,
          { initialEntries: [entry] },
          React.createElement(LanguageProvider, null, React.createElement(App)),
        ),
      )
      const html = await new Response(prelude).text()
      cache.set(entry, html)
      return html
    }
    for (const path of routes) {
      const html = await render(path)
      assert.equal(
        (html.match(/<h1\b/g) || []).length,
        1,
        path + ': one heading',
      )
      assert.ok(!html.includes('404 / THE OBSERVER'), path + ': page exists')
      if (/^\/(japan|united-states)(?:\/[^/]+|\/regions\/[^/]+)?$/.test(path)) {
        const bar = html.match(
          /<div class="country-route-bar">[\s\S]*?<nav id="country-topics"[^>]*>[\s\S]*?<\/nav>/,
        )?.[0]
        assert.ok(
          bar && !html.includes('class="country-nav"'),
          path + ': shared country navigation',
        )
        assert.ok(
          !bar.includes('</div>'),
          path + ': topics inside the same row',
        )
        const selected = bar.match(/<a\b[^>]*aria-current="page"[^>]*>/g) || []
        const [, nation, section] = path.split('/')
        const target = ['overview', 'regions', 'research'].includes(section)
          ? '/overview'
          : !section || section === 'centres'
            ? ''
            : '/' + section
        const topic = target !== '' && target !== '/overview'
        if (section !== 'research') {
          const mast = html.match(
            /<header class="country-mast"[^>]*>[\s\S]*?<\/header>/,
          )?.[0]
          assert.ok(
            mast?.includes('class="directory-landscape"'),
            path + ': country illustration',
          )
          assert.ok(
            mast.includes('class="country-trail"') && mast.includes('<h1>'),
            path + ': header and breadcrumb',
          )
          if (topic) {
            const label = sections.find(([id]) => id === section)[lang + 1]
            const escape = (value) =>
              value.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')
            assert.ok(mast.includes(escape(label)), path + ': correct title')
            assert.ok(
              mast.includes(escape(sectionDescriptions[section][lang])),
              path + ': correct introduction',
            )
          }
        } else {
          assert.ok(
            html.includes('class="country-workspace-header"'),
            path + ': research breadcrumb',
          )
        }
        assert.equal(
          bar.includes('data-expanded="true"'),
          topic,
          path + ': keep topics visible on topic pages',
        )
        for (const [id] of sections) {
          if (id !== 'centres')
            assert.ok(
              bar.includes('href="/' + nation + '/' + id + '"'),
              path + ': direct link to ' + id,
            )
        }
        assert.equal(selected.length, 1, path + ': one active country section')
        assert.ok(
          selected[0].includes('href="/' + nation + target + '"'),
          path + ': correct country section',
        )
      }
      if (path === '/united-states/research' || path === '/japan/research') {
        const japan = path.startsWith('/japan')
        const volumes = html.match(
          /class="library-volumes"[\s\S]*?<\/div>\s*<div class="library-results"/,
        )?.[0]
        assert.equal(
          (volumes?.match(/aria-pressed=/g) || []).length,
          japan ? 9 : 8,
          path + ': all volume choices',
        )
        assert.ok(
          html.includes('class="library-entries"'),
          path + ': chapter index',
        )
        const narrow = await render(
          path + (japan ? '?volume=8&q=Tokyo' : '?volume=7&q=California'),
        )
        assert.ok(
          narrow.includes(
            japan
              ? '/japan/regions/tokyo'
              : '/united-states/regions/california',
          ),
          path + ': filtered profile',
        )
        const empty = await render(path + '?q=no_such_chapter_999')
        assert.ok(
          empty.includes('class="library-empty"'),
          path + ': no matches',
        )
      }
      if (path === '/united-states/overview') {
        const reading = html.match(
          /<section class="overview-reading"[\s\S]*?<\/section>/,
        )?.[0]
        assert.ok(reading, 'Grouped overview reading')
        assert.equal(
          (reading.match(/class="detail-modal-card reading-chapter"/g) || [])
            .length,
          3,
        )
        for (const id of ['1.3', '2.1', '5.3']) {
          assert.ok(
            reading.includes('class="reading-number">' + id + '</span>'),
            'Chapter ' + id,
          )
        }
        for (const destination of ['research', 'regions']) {
          assert.ok(
            reading.includes('href="/united-states/' + destination + '"'),
            'Reading section: ' + destination,
          )
        }
      }
      if (path === '/japan/overview' || path === '/united-states/overview') {
        const japan = path.startsWith('/japan')
        const regional = path + '?view=' + (japan ? 'regions' : 'states')
        const ranking = await render(regional)
        assert.equal(
          (ranking.match(/class="region-profile"/g) || []).length,
          10,
          path + ' ranking page',
        )
        const table = await render(regional + '&display=table&page=2')
        assert.ok(
          table.includes('aria-sort="descending"') &&
            table.includes('class="region-matrix"'),
          path + ' table',
        )
        assert.ok(
          !table.includes('class="region-rank"'),
          path + ' one display at a time',
        )
        const comparison = await render(regional + '&compare=two')
        assert.equal(
          (comparison.match(/class="duo-row"/g) || []).length,
          japan ? 7 : 6,
          path + ' all paired measures',
        )
        assert.ok(
          comparison.includes(
            japan ? '+774' : language === 'en' ? 'Not reported' : '未报告',
          ),
          path + ' change or missing value',
        )
        const filter = await render(regional + (japan ? '&q=東京' : '&q=加州'))
        assert.equal(
          (filter.match(/class="region-profile"/g) || []).length,
          1,
          path + ' local search',
        )
        const sources = await render(
          path + '?view=sources&source=' + (japan ? 'J01' : 'NIEER'),
        )
        assert.ok(
          sources.includes(japan ? 'www.cfa.go.jp' : 'nieer.org'),
          path + ' searchable references',
        )
        const library = await render(path + '?view=library')
        assert.ok(
          library.includes('class="library-volume-section"'),
          path + ' volume groups',
        )
        const figures = await render(path + '?view=figures')
        assert.ok(
          figures.includes('class="figure-collection"'),
          path + ' figure collection',
        )
        for (const result of [
          ranking,
          table,
          comparison,
          filter,
          sources,
          library,
          figures,
        ]) {
          assert.equal(
            (
              result.match(
                /aria-pressed="true" aria-controls="report-view"/g,
              ) || []
            ).length,
            1,
            path + ' active tool',
          )
          assert.equal(
            (result.match(/<h1\b/g) || []).length,
            1,
            path + ' single heading',
          )
        }
      }
      if (path === '/united-states/overview' && language === 'en') {
        for (const [view, marker] of [
          ['states', 'Compare two states'],
          ['library', 'Search topics or states'],
          ['figures', 'U.S. report figures'],
          ['sources', 'Search sources'],
        ]) {
          const panel = await render(path + '?view=' + view)
          assert.equal(
            (
              panel.match(/aria-pressed="true" aria-controls="report-view"/g) ||
              []
            ).length,
            1,
            view + ': one active report tool',
          )
          assert.ok(panel.includes(marker), view + ': inline content')
          assert.equal(
            (panel.match(/<h1\b/g) || []).length,
            1,
            view + ': single page heading',
          )
        }
      }
      const nav = html.match(
        /<nav[^>]*aria-label="(?:Main navigation|主导航)"[^>]*>[\s\S]*?<\/nav>/,
      )[0]
      const active = [...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)]
      assert.equal(active.length, 1, path + ': one active nation or top tab')
      const expected = path.startsWith('/japan')
        ? '/japan'
        : path.startsWith('/united-states')
          ? '/united-states'
          : path
      assert.ok(
        active[0][0].includes('href="' + expected + '"'),
        path + ': active tab',
      )
      for (const pair of html.matchAll(
        /class="pair [^"]*"><span lang="([^"]+)"/g,
      ))
        assert.equal(
          pair[1],
          language === 'en' ? 'en' : 'zh-CN',
          path + ': language order',
        )
      for (const link of html.matchAll(/href="([^"]+)"/g)) {
        const href = link[1]
        if (href.startsWith('http')) continue
        if (href.startsWith(server.config.base + 'images/')) {
          assert.ok(
            existsSync(
              'public/' +
                decodeURIComponent(href.slice(server.config.base.length)),
            ),
            'Missing linked image ' + href,
          )
          continue
        }
        const [target, anchor] = href.replaceAll('&amp;', '&').split('#')
        const destination = target.split('?')[0] || path
        if (!routes.includes(destination)) {
          assert.match(
            destination,
            /^\/(?:japan|united-states)\/(?:regions|research|companies)(?:\/[^/]+)?$/,
            path + ': known link ' + href,
          )
          const page = await render(destination)
          assert.ok(
            !page.includes('404 / THE OBSERVER') && /<h[12]\b/.test(page),
            path + ': linked page ' + href,
          )
        }
        if (anchor) {
          const linked =
            target && target !== path
              ? await render(target.startsWith('?') ? path + target : target)
              : html
          assert.ok(
            linked.includes('id="' + decodeURIComponent(anchor) + '"'),
            path + ': anchor ' + href,
          )
        }
      }
      checked++
    }
    const monthly = await render('/monthly')
    assert.ok(
      monthly.includes(lang ? 'Monthly Updates' : '月度更新'),
      'Monthly Updates title',
    )
    assert.equal(
      (monthly.match(/class="monthly-entry"/g) || []).length,
      monthlyUpdates.length,
      'Only supplied monthly records',
    )
    for (const update of monthlyUpdates) {
      assert.ok(monthly.includes(update.title[lang]), 'Published update')
      assert.ok(
        update.sources.length &&
          update.sources.every((source) => monthly.includes(source.url)),
        'Update sources',
      )
    }
    const monthlyFiltered = await render(
      '/monthly?month=2026-11&country=japan&topic=centres',
    )
    assert.ok(
      monthlyFiltered.includes('class="monthly-empty"') &&
        !monthlyFiltered.includes('class="monthly-entry"'),
      'Filters preserve empty state',
    )
    for (const country of countries) {
      const base = '/' + country.slug
      const html = await render(base + '/types')
      const sector = await render(base + '/sector')
      if (country.slug === 'united-states') {
        assert.equal(
          (html.match(/class="provider-bars"/g) || []).length,
          3,
          'US provider figures',
        )
        assert.ok(
          html.includes('class="research-system-grid"') &&
            html.includes('81,600') &&
            html.includes('32.6%') &&
            html.includes('50.2%'),
          'US eligibility and 2024 survey values',
        )
        assert.ok(
          html.indexOf('class="us-provider-overview"') <
            html.indexOf('class="topic-reading"') &&
            html.indexOf('class="topic-reading"') <
              html.indexOf('class="topic-source-stack"'),
          'US provider reading order',
        )
        assert.equal(
          (sector.match(/class="sector-metric-preview"/g) || []).length,
          3,
          'US data views',
        )
        assert.equal(
          (sector.match(/sector-context-card/g) || []).length,
          6,
          'US explainers',
        )
        const timeline = sector.indexOf('class="sector-timeline-strip"')
        assert.ok(
          timeline > 0 &&
            timeline < sector.indexOf('class="topic-source-stack'),
          'US timeline precedes references',
        )
      }
      const curriculum = await render(base + '/curriculum')
      assert.ok(
        sector.includes('class="guide-policy"') &&
          sector.includes('id="school-policy-example"'),
        base + ' policy and school sources',
      )
      assert.ok(
        html.includes('class="guide-school-index"'),
        base + ' school comparison',
      )
      assert.ok(
        curriculum.includes('id="school-activity"') &&
          curriculum.includes('class="topic-reading"'),
        base + ' classroom observations and reading',
      )
      const courseParts = [
        'class="course-overview"',
        'class="course-activity"',
        'class="course-progression"',
        'id="school-activity"',
        'class="topic-reading"',
        'class="topic-source-stack"',
      ].map((marker) => curriculum.indexOf(marker))
      assert.ok(
        courseParts.every(
          (pos, i) => pos >= 0 && (!i || pos > courseParts[i - 1]),
        ),
        base + ' curriculum order',
      )
      assert.equal(
        (curriculum.match(/class="course-row"/g) || []).length,
        5,
        base + ' learning areas',
      )
      for (const s of schools.filter(
        (s) => s.country === country.slug && visits[s.id],
      )) {
        const path = base + '/centres/' + s.id
        const photoRoot =
          '/observer_website/images/schools/' + visits[s.id].variant + '/'
        for (const page of [base, path, path + '?view=research']) {
          const rendered = await render(page)
          assert.ok(
            rendered.includes(photoRoot),
            page + ' school photos: ' + s.id,
          )
          assert.ok(
            !rendered.includes('-preview.local/'),
            page + ' must not require local photos',
          )
        }
        if (['fuji', 'bing'].includes(visits[s.id].variant))
          assert.ok(
            (await render('/')).includes(photoRoot),
            s.id + ' homepage photo',
          )
        const policy = await render(
          base + '/sector?school=' + s.id + '#school-policy-example',
        )
        assert.ok(
          html.includes(visits[s.id].operator[lang]),
          s.id + ' operator',
        )
        for (const scene of visits[s.id].scenes) {
          const selected = await render(
            base + '/curriculum?school=' + s.id + '&scene=' + scene.id,
          )
          assert.ok(
            selected.includes('class="course-focus"'),
            s.id + ' curriculum focus ' + scene.id,
          )
          assert.ok(
            selected.includes(path + '?scene=' + scene.id + '#scenes'),
            s.id + ' scene ' + scene.id,
          )
        }
        assert.ok(
          policy.includes(path + '#after'),
          s.id + ' return to school policy',
        )
        assert.ok(
          policy.includes(
            visits[s.id].sources[visits[s.id].policySources[0]].url,
          ),
          s.id + ' policy evidence',
        )
        assert.ok(
          (await render(path)).includes(
            '/sector?school=' + s.id + '#school-policy-example',
          ),
          s.id + ' policy link',
        )
      }
      assert.ok(
        !html.includes('This topic is in preparation'),
        'Types is a real directory view',
      )
      for (const type of providerTypes.filter((t) =>
        t.countries.includes(country.slug),
      )) {
        const group = html
          .split('id="provider-' + type.id + '"')[1]
          ?.split('</section>')[0]
        assert.ok(group, 'Type group ' + type.id)
        assert.ok(group.includes(type.description[lang]), 'Type explanation')
        for (const school of schools) {
          const matches =
            school.country === country.slug &&
            getVerifiedProviderTypes(school).some((t) => t.id === type.id)
          assert.equal(
            group.includes('/' + school.country + '/centres/' + school.id),
            matches,
            'Only verified type matches: ' + school.id,
          )
        }
      }
    }
    for (const school of schools) {
      const profile = await render(
        '/' + school.country + '/centres/' + school.id + '?view=research',
      )
      const types = getVerifiedProviderTypes(school)
      if (!types.length)
        assert.ok(
          profile.includes(
            lang ? 'Provider type pending verification' : '机构类型待核实',
          ),
          'Unknown type stays unknown',
        )
      for (const type of types) {
        assert.ok(profile.includes(type.label[lang]), 'Profile type label')
        assert.ok(profile.includes(type.source.url), 'Classification source')
        assert.ok(profile.includes(type.source.checkedAt), 'Verification date')
      }
    }
    for (const c of countries) {
      const directory = await render('/' + c.slug)
      const pilot =
        c.slug === 'japan' ? 'fuji-kindergarten' : 'bing-nursery-school'
      assert.ok(
        directory
          .split('class="school-card"')[1]
          .includes('/centres/' + pilot + '"'),
        'Featured school first',
      )
      for (const school of schools.filter((s) => s.country === c.slug)) {
        const entry = directory
          .split('aria-labelledby="visit-' + school.id + '"')[1]
          ?.split('</article>')[0]
        assert.ok(
          entry && entry.includes(visits[school.id].institutionType[lang]),
          'Provider: ' + school.id,
        )
        assert.ok(
          entry.includes(visits[school.id].lead[lang]),
          'Highlight: ' + school.id,
        )
        assert.ok(
          entry.includes(school.ages[lang].replace(/^(?:Ages |From age )/, '')),
          'Age: ' + school.id,
        )
        assert.ok(
          entry.includes('/' + c.slug + '/regions/' + school.region + '"'),
          'Region: ' + school.id,
        )
        const original = await render(
          '/' + c.slug + '?q=' + encodeURIComponent(school.original),
        )
        assert.ok(
          original.includes('/centres/' + school.id + '"'),
          'Original name: ' + school.id,
        )
      }
      assert.equal(
        (directory.match(/class="school-card"/g) || []).length,
        3,
        'Three schools per country',
      )
      for (const s of schools)
        assert.equal(
          directory.includes('/' + s.country + '/centres/' + s.id),
          s.country === c.slug,
          'Country isolation: ' + s.id,
        )
      const empty = await render('/' + c.slug + '?q=not-a-real-school')
      assert.equal(
        (empty.match(/class="school-card"/g) || []).length,
        0,
        'Empty search',
      )
      const school = schools.find((s) => s.country === c.slug)
      const filtered = await render(
        '/' + c.slug + '?q=' + encodeURIComponent(school.original),
      )
      assert.equal(
        (filtered.match(/class="school-card"/g) || []).length,
        1,
        'Search original school name',
      )
      const profile = await render({
        pathname: '/' + c.slug + '/centres/' + school.id,
        state: { directorySearch: '?approach=play' },
      })
      assert.ok(
        profile.includes('href="/' + c.slug + '?approach=play"'),
        'Profile returns to directory filters',
      )
      for (const section of [
        'essentials',
        'school-policy',
        'school-practice',
        'school-operations',
        'school-sources',
      ])
        assert.ok(
          profile.includes('id="' + section + '"'),
          'Profile section ' + section,
        )
    }
    for (const path of [
      '/missing',
      '/japan/not-a-section',
      '/japan/centres/missing',
      '/united-states/centres/fuji-kindergarten',
      '/united-states/operations/local-demand',
    ])
      assert.ok(
        (await render(path)).includes('404 / THE OBSERVER'),
        '404: ' + path,
      )
  }
  assert.equal(
    filterSchools(schools, { query: '  BING  ' }).length,
    1,
    'Trimmed case-insensitive search',
  )
  assert.equal(
    filterSchools(schools, { query: 'ふじようちえん' }).length,
    1,
    'Japanese search',
  )
  assert.equal(
    filterSchools(schools, { query: '藤幼兒園' }).length,
    1,
    'Traditional Chinese Fuji search',
  )
  assert.equal(
    filterSchools(schools, { query: '賓幼兒學校' }).length,
    1,
    'Traditional Chinese Bing search',
  )
  assert.equal(
    filterSchools(schools, { region: 'maryland', approach: 'montessori' })
      .length,
    1,
    'Combined filters',
  )
  assert.equal(
    filterSchools(schools, { region: 'maryland', approach: 'reggio' }).length,
    0,
    'Nonmatching filters',
  )
  assert.equal(
    new Set(schools.map((s) => s.id)).size,
    schools.length,
    'Unique school IDs',
  )
  for (const school of schools)
    assert.ok(
      school.sources.every((s) => s.url.startsWith('https://')) &&
        school.checked,
      'Source records',
    )
  const exampleSchool = schools.find((s) => s.id === 'bing-nursery-school')
  const verified = exampleSchool.providerClassifications[0]
  for (const record of [
    { ...verified, status: 'pending' },
    { ...verified, source: null },
    { ...verified, typeId: 'invented-type' },
    { ...verified, source: { ...verified.source, checkedAt: null } },
    { ...verified, source: { ...verified.source, evidence: [] } },
  ])
    assert.equal(
      getVerifiedProviderTypes({
        ...exampleSchool,
        providerClassifications: [record],
      }).length,
      0,
      'Unverified/unsupported classifications excluded',
    )
  assert.equal(
    getVerifiedProviderTypes({
      ...exampleSchool,
      providerClassifications: [{ ...verified, typeId: 'kindergarten' }],
    }).length,
    0,
    'Wrong-country type excluded',
  )
  assert.equal(
    getVerifiedProviderTypes({
      ...exampleSchool,
      providerClassifications: [verified, verified],
    }).length,
    1,
    'Duplicate type counted once',
  )
  assert.equal(
    getVerifiedProviderTypes(schools.find((s) => s.id === 'fuji-kindergarten'))
      .length,
    2,
    'Fuji has two sourced categories',
  )
  assert.equal(
    getSchoolsByProviderType(schools, 'japan', 'kindergarten').length,
    3,
    'Three verified Japanese kindergartens',
  )
  console.log(
    'PASS: ' +
      checked +
      ' route/language combinations, school search and filters, country isolation, source records, profile anchors, return links and missing pages.',
  )
} finally {
  delete globalThis.localStorage
  await server.close()
}
