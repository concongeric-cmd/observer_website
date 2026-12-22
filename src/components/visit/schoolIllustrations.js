// Original editorial illustrations. The central subject sits inside the square gallery crop.
const ink = '#153f3c',
  green = '#377764',
  mint = '#a7c79c',
  white = '#fff2cd',
  red = '#d75632',
  gold = '#f6b537',
  wood = '#bc673d',
  tan = '#e9aa63',
  blue = '#4d9093'
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const path = (d, c) => '<path d="' + d + '" fill="' + c + '"/>'
const line = (d, c = ink, w = 6) =>
  '<path d="' +
  d +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
const box = (x, y, w, h, c, r = 0) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '"/>'
const dot = (x, y, r, c) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'
const oval = (x, y, w, h, c) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  w +
  '" ry="' +
  h +
  '" fill="' +
  c +
  '"/>'
const at = (x, y, s, art, deg = 0) =>
  '<g transform="translate(' +
  x +
  ' ' +
  y +
  ') rotate(' +
  deg +
  ') scale(' +
  s +
  ')">' +
  art +
  '</g>'
const block = (x, y, w, h, c) =>
  box(x + 6, y + 9, w, h, '#1b2c3033', 6) + box(x, y, w, h, c, 6)
const grass = seq(22, (i) =>
  at(
    18 + i * 36,
    465 + ((i * 71) % 120),
    0.5 + (i % 4) * 0.16,
    line('M-6 1l-7-11 M0 0l3-18 M6 0l10-9', i % 2 ? green : mint, 4),
  ),
)
const tree =
  path('M-9 0L-4-245H6L10 0Z', ink) +
  oval(0, -205, 75, 128, green) +
  oval(-31, -232, 44, 93, '#53865e') +
  line('M0-27V-264 M0-160l-45-53 M0-120l47-61 M0-210l25-33', ink, 6)
const leaves = seq(6, (i) =>
  at(
    0,
    -i * 18,
    1,
    path('M0 0q-39 2-44-32Q-8-35 0 0', i % 2 ? green : ink),
    i % 2 ? 110 : 5,
  ),
)
const plant =
  line('M0 0V-114', green, 5) +
  leaves +
  path('M-42 0H42L30 78H-30Z', red) +
  box(-48, -5, 96, 15, wood, 3) +
  path('M-18 10H33L23 75H12Z', '#ff9963')
const books = seq(7, (i) =>
  at(
    i * 25,
    0,
    1,
    box(
      0,
      -90 + (i % 3) * 9,
      23,
      90 - (i % 3) * 9,
      [red, ink, white, green, gold, blue, tan][i],
      3,
    ) + box(2, -24, 19, 4, white),
    i === 6 ? 12 : 0,
  ),
)
const sky =
  box(0, 0, 800, 600, '#b8d9ce') +
  dot(535, 127, 67, '#ffe1a0') +
  path('M0 218Q125 110 300 230T800 130V600H0Z', '#8eb49a') +
  path('M0 295Q230 171 428 260T800 209V600H0Z', mint)
const grove =
  at(110, 385, 1.42, tree) +
  at(675, 373, 1.14, tree) +
  at(750, 376, 1.7, tree) +
  at(26, 404, 1, tree)
const road = path(
  'M300 601C540 459 209 434 469 331C292 464 750 460 608 601',
  white,
)
const roof =
  path('M157 232L292 121H513L655 232Z', ink) +
  box(195, 232, 410, 134, white) +
  seq(
    6,
    (i) =>
      box(208 + 65 * i, 255, 51, 110, i % 2 ? blue : green, 2) +
      box(208 + 65 * i, 287, 51, 4, white),
  ) +
  box(183, 359, 435, 14, wood)
const outdoors = sky + roof + grove + grass
const desk =
  box(0, 0, 800, 600, '#275c54') +
  dot(433, 344, 308, green) +
  box(0, 340, 800, 260, tan) +
  seq(9, (i) =>
    line(
      'M' + (i * 135 - 150) + ' 600L' + (i * 85 + 70) + ' 340',
      '#b16a42',
      2,
    ),
  )
const room =
  box(0, 0, 800, 600, '#efc987') +
  box(123, 45, 554, 257, white) +
  box(138, 58, 524, 229, '#a6d9d5') +
  path('M138 237Q255 93 392 203T662 142V287H138Z', mint) +
  dot(508, 129, 49, '#ffd764') +
  seq(3, (i) => box(270 + i * 130, 55, 13, 240, white)) +
  box(110, 294, 580, 16, wood) +
  box(0, 358, 800, 242, '#ce784a') +
  path('M50 600L238 360H622L790 600Z', '#e89253')
const mat = oval(402, 465, 270, 86, ink) + oval(402, 458, 244, 70, green)
const bucket =
  oval(0, 85, 76, 17, '#422b2440') +
  path('M-64-43H64L48 73Q0 95-48 73Z', red) +
  path('M24-43H50L40 75L19 80Z', '#ee8756') +
  oval(0, -43, 66, 16, '#873621') +
  line('M-54-28C-69-157 74-145 54-30', ink, 7) +
  dot(54, -30, 6, gold)
const bowl =
  oval(0, 49, 94, 16, '#482c2966') +
  path('M-93-12Q-85 56 0 56T93-12Z', red) +
  oval(0, -12, 94, 26, ink) +
  oval(0, -9, 83, 20, wood) +
  box(-43, -12, 25, 12, white) +
  box(4, -4, 21, 10, white) +
  seq(5, (i) => dot(i * 17 - 12, 2 - ((i * 7) % 14), 5, mint)) +
  seq(3, (i) =>
    line('M' + (i * 30 - 27) + '-55q-14-21 0-40t0-35', '#fff3ccaa', 5),
  )
const rice =
  path('M-66 0Q-87-9-76-32L-25-114Q0-145 25-114L76-32Q87-9 66 0Z', white) +
  box(-27, -61, 54, 62, ink, 3) +
  seq(6, (i) => dot(i * 9 - 28, -74 - ((i * 13) % 27), 2.6, wood))
const field =
  sky +
  grove +
  path('M0 375Q340 321 800 370V600H0Z', '#dca779') +
  oval(400, 450, 331, 88, white) +
  oval(400, 450, 321, 81, '#dca779') +
  line('M0 74Q400 231 800 74', ink, 3) +
  seq(13, (i) =>
    at(
      40 + 60 * i,
      151 - (i - 6) ** 2 * 1.75,
      1,
      path('M-23 0L0 55L23 0Z', [red, gold, white, green][i % 4]),
      (6 - i) * 3,
    ),
  )
const flowers = seq(7, (i) =>
  at(
    180 + i * 72,
    436 + 35 * (i % 2),
    0.63,
    line('M0 10V-80', green, 6) +
      leaves +
      dot(0, -102, 17, [red, gold, white][i % 3]),
  ),
)
const paintings = {
  'ochanomizu-doors':
    sky +
    box(0, 365, 800, 235, '#aec884') +
    box(0, 382, 800, 61, '#efd6a3') +
    box(46, 176, 708, 206, '#bb643f') +
    box(35, 160, 730, 18, ink, 3) +
    seq(6, (i) =>
      at(
        58 + i * 116,
        211,
        1,
        box(0, 24, 33, 92, ink) +
          box(4, 28, 25, 84, '#a8d4cd') +
          box(0, 55, 33, 4, ink) +
          box(40, 16, 60, 151, ink) +
          box(46, 22, 48, 139, '#ffdd99') +
          path('M46 22L80 34V168L46 161Z', green) +
          path('M51 29L75 38V96L51 93Z', '#aecec6') +
          dot(73, 110, 3, gold) +
          box(34, 4, 72, 12, ink, 2) +
          box(35, 165, 70, 8, white) +
          box(30, 173, 80, 8, tan),
      ),
    ) +
    grass +
    at(45, 480, 0.8, tree) +
    at(768, 468, 0.68, tree) +
    at(80, 170, 0.8, flowers),
  'ochanomizu-path':
    outdoors + road + at(226, 518, 1.53, tree) + at(591, 452, 0.87, tree),
  'ochanomizu-gate':
    outdoors +
    path('M237 600L363 369H443L570 600Z', white) +
    seq(2, (i) =>
      at(
        i ? 507 : 232,
        249,
        1,
        box(0, 0, 59, 205, wood) +
          box(-7, -8, 73, 18, ink) +
          box(9, 28, 40, 29, gold) +
          seq(5, (j) =>
            box(i ? 63 + j * 25 : -127 + j * 25, 52, 19, 135, ink, 4),
          ),
      ),
    ),
  'ochanomizu-hill':
    sky +
    roof +
    grove +
    path('M0 536Q371-8 800 488V600H0Z', '#66904f') +
    path(
      'M91 600Q186 340 411 261Q202 387 219 600ZM540 600C646 427 351 399 411 261C392 440 714 328 699 600Z',
      white,
    ) +
    at(405, 265, 0.58, tree) +
    grass,
  'ochanomizu-sprout':
    room +
    box(0, 382, 800, 218, tan) +
    at(284, 340, 0.89, plant) +
    at(430, 304, 1.66, plant) +
    at(594, 360, 0.65, plant),
  'ochanomizu-lunch':
    desk +
    box(157, 216, 407, 206, ink, 30) +
    box(165, 206, 391, 192, red, 26) +
    box(178, 220, 222, 163, white, 21) +
    seq(6, (i) => dot(196 + i * 21, 306 + (i % 2) * 23, 4, wood)) +
    seq(3, (i) => dot(463 + i * 20, 257 + i * 43, 39, [gold, green, red][i])) +
    dot(284, 298, 26, red) +
    at(625, 316, 0.62, bowl) +
    line('M219 452H533M219 469H533', ink, 7),
  'wako-building':
    sky +
    roof +
    grove +
    path('M0 419 Q280 379 800 415V600H0Z', '#dea570') +
    oval(400, 519, 320, 87, white) +
    oval(400, 519, 311, 81, '#dea570'),
  'wako-yard':
    field +
    at(332, 440, 0.68, bucket) +
    dot(502, 452, 32, red) +
    line('M478 434q20 20 48 37', white, 5),
  'wako-sand':
    sky +
    grove +
    path('M0 390Q183 176 400 329T800 280V600H0Z', '#e6b673') +
    path('M492 314C317 391 543 441 173 600H379C592 441 415 410 492 314', blue) +
    at(330, 343, 1.18, bucket) +
    at(575, 402, 0.8, bucket) +
    line('M194 462l88-43', ink, 9) +
    path('M270 423l57-50 22 45-63 18Z', red),
  'wako-den':
    room +
    path('M0 0H800V600H671V310A271 258 0 0 0 129 310V600H0Z', wood) +
    mat +
    box(200, 331, 406, 52, wood) +
    at(227, 330, 1.1, books) +
    at(455, 330, 0.82, books) +
    path(
      'M288 427Q374 411 399 446Q442 410 522 429L540 495Q457 480 400 508Q374 481 268 493Z',
      white,
    ) +
    line('M399 447V504', tan, 4),
  'wako-well':
    sky +
    grove +
    grass +
    box(274, 153, 26, 249, wood) +
    box(501, 153, 26, 249, wood) +
    path('M199 185L399 65 601 185Z', ink) +
    line('M397 168V350', wood, 6) +
    box(246, 315, 309, 142, '#818c7b', 14) +
    seq(3, (i) => line('M257 ' + (351 + 38 * i) + 'h280', '#a1b7a2', 5)) +
    oval(400, 316, 154, 35, ink) +
    oval(400, 322, 129, 23, blue) +
    at(516, 410, 1.03, bucket),
  'wako-rice':
    desk +
    oval(336, 393, 198, 48, ink) +
    oval(336, 385, 191, 42, mint) +
    at(266, 376, 1.06, rice) +
    at(400, 385, 1.17, rice) +
    at(555, 392, 1, bowl) +
    line('M207 452L534 476M208 466L534 493', red, 7),

  'boulder-tools':
    desk +
    block(190, 150, 414, 296, wood) +
    box(205, 164, 384, 267, '#ebbf7e', 8) +
    at(
      314,
      260,
      1,
      dot(0, 0, 83, ink) +
        dot(0, 0, 71, '#acd4ca') +
        line('M0 90V190', ink, 28) +
        line('M-49-16Q-37-47-12-49', white, 10),
      -31,
    ) +
    at(
      517,
      291,
      1,
      box(-19, -109, 38, 220, red, 5) +
        seq(10, (i) => box(-19, i * 21 - 99, i % 3 ? 13 : 24, 3, white)),
      12,
    ),
  'boulder-light':
    desk +
    block(165, 170, 467, 296, wood) +
    box(177, 158, 442, 286, white, 12) +
    dot(307, 285, 97, '#e74b22ba') +
    dot(461, 290, 100, '#259583bc') +
    path('M392 192L258 397H542Z', '#f2be1bab') +
    seq(4, (i) =>
      box(243 + 76 * i, 386, 51, 21, [red, blue, green, wood][i], 5),
    ),
  'boulder-ramp':
    room +
    path('M144 438L234 163 550 438Z', ink) +
    line('M205 136L558 438H694', tan, 22) +
    line('M205 130L558 432H694', white, 5) +
    seq(4, (i) =>
      dot(
        293 + i * 92,
        159 + i * 78,
        31,
        ['#d7563244', '#d7563277', '#d75632ac', red][i],
      ),
    ) +
    box(239, 358, 160, 14, green),
  'boulder-tank':
    desk +
    block(161, 109, 476, 331, ink) +
    box(177, 126, 444, 292, blue, 4) +
    path('M177 369Q260 335 360 377T621 346V418H177Z', tan) +
    seq(4, (i) =>
      line(
        'M' + (220 + i * 28) + ' 370q-27-63 2-80t-3-69',
        i % 2 ? green : mint,
        12,
      ),
    ) +
    seq(3, (i) =>
      at(
        446 + (i % 2) * 68,
        200 + i * 66,
        0.88 - i * 0.1,
        oval(0, 0, 65, 32, i === 1 ? gold : red) +
          path('M-45 0L-104-36V35Z', white) +
          dot(36, -5, 5, ink) +
          line('M-13-27v54', white, 10),
      ),
    ) +
    seq(7, (i) =>
      dot(568 + (i % 2) * 20, 308 - i * 22, 8 - i * 0.6, '#c6eeeeaf'),
    ),
  'boulder-shelf':
    room +
    box(174, 149, 453, 309, wood, 5) +
    box(190, 166, 419, 275, ink) +
    at(213, 286, 1, books) +
    seq(3, (i) => dot(447 + i * 59, 257, 29, [gold, red, mint][i])) +
    box(180, 286, 434, 13, tan) +
    seq(3, (i) =>
      at(
        209 + i * 129,
        372,
        1,
        seq(4, (j) =>
          at(
            j * 19 + 20,
            15,
            0.65,
            box(0, -103, 16, 115, [white, red, green, gold][j]),
            j * 12 - 20,
          ),
        ) +
          box(0, -6, 115, 73, tan, 6) +
          box(30, 17, 54, 21, white, 3),
      ),
    ),
  'greenspring-room':
    room +
    mat +
    box(190, 287, 420, 98, wood) +
    box(201, 296, 398, 77, ink) +
    at(225, 371, 0.8, books) +
    at(566, 242, 0.6, plant) +
    at(415, 230, 0.72, plant) +
    box(307, 395, 22, 113, wood) +
    box(487, 395, 22, 113, wood) +
    oval(407, 396, 162, 33, tan) +
    oval(407, 388, 162, 33, white),
  'greenspring-beads':
    desk +
    block(170, 137, 469, 321, wood) +
    box(187, 151, 436, 289, white, 9) +
    seq(10, (i) =>
      seq(10, (j) =>
        at(
          369 + i * 23,
          185 + j * 23,
          1,
          dot(0, 0, 11, wood) + dot(0, -2, 10, gold) + dot(-3, -5, 3, white),
        ),
      ),
    ) +
    seq(
      10,
      (i) =>
        dot(292, 185 + i * 23, 11, wood) + dot(292, 183 + i * 23, 10, gold),
    ) +
    dot(227, 392, 11, wood) +
    dot(227, 390, 10, gold),
  'greenspring-bread':
    desk +
    block(184, 272, 423, 172, wood) +
    oval(381, 358, 146, 48, '#50322173') +
    oval(377, 319, 140, 77, '#b65929') +
    oval(374, 304, 136, 71, '#eea440') +
    seq(4, (i) =>
      at(
        305 + i * 52,
        284,
        1,
        path('M-5-34Q34 19 5 51Q13 17-5-34Z', white),
        16,
      ),
    ) +
    at(
      550,
      287,
      0.75,
      box(-8, -88, 16, 176, wood, 6) + box(-32, -64, 64, 128, white, 10),
      21,
    ) +
    seq(9, (i) => dot(273 + 36 * i, 406 + ((i * 19) % 28), 4, white)),
  'greenspring-garden':
    sky +
    grove +
    roof +
    seq(2, (i) =>
      at(
        0,
        60 * i,
        1,
        flowers +
          box(155, 436, 488, 62, wood) +
          box(142, 429, 517, 18, tan) +
          seq(7, (j) => dot(190 + 70 * j, 466, 4, ink)),
      ),
    ),
  'greenspring-care':
    room +
    box(0, 328, 800, 272, tan) +
    at(262, 316, 1.23, books) +
    path(
      'M167 360Q321 324 394 371Q455 322 627 356L660 468Q489 436 394 490Q317 446 139 472Z',
      white,
    ) +
    line('M394 372V484', wood) +
    dot(296, 398, 31, gold) +
    seq(3, (i) => line('M446 ' + (380 + i * 21) + 'l111 -4', green, 5)) +
    line('M528 437L609 281', red, 14),
}
export const schoolIllustrations = Object.fromEntries(
  Object.entries(paintings).map(([key, painting]) => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="1200" height="900"><defs><pattern id="paper" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".94" fill="#562901" opacity=".1"/></pattern></defs>' +
      painting +
      box(0, 0, 800, 600, 'url(#paper)') +
      '</svg>'
    return [key, 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)]
  }),
)
