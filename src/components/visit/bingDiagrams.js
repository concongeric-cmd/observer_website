// Original editorial drawings, separate from the school's photographs.
// The shapes illustrate materials and activities, not the layout of a particular room.
const art = (caption, source, body, sky = '#f2e8ce', ground = '#cfab7c') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 640">
 <defs>
 <pattern id="dots" patternUnits="userSpaceOnUse" width="9" height="7"><circle cx="2" cy="4" r=".9" fill="#5c4725" opacity=".18"/></pattern>
 <g id="tree">
 <path d="M-18 5 Q-3-88-26-248 L-6-234 L7-154 L41-234 L53-227 L15-105 L19 4Z" fill="#724634"/>
 <g fill="#37665a"><circle cx="-58" cy="-200" r="82"/><circle cx="54" cy="-239" r="105"/><circle cx="-5" cy="-320" r="94"/></g>
 <g fill="#729856"><circle cx="-48" cy="-283" r="95"/><circle cx="53" cy="-285" r="75"/></g>
 <circle cx="-70" cy="-300" r="53" fill="#9bb562"/><path d="M-9 0Q0-103-22-193" stroke="#aa7550" fill="none" stroke-width="5"/>
 </g>
 <g id="stump"><path d="M-45 0v43a45 17 0 0 0 90 0V0" fill="#814e31"/><path stroke="#b67947" stroke-width="4" d="M-35 6v36m15-27v33m33-36v44M32 9v33"/><ellipse rx="45" ry="15" fill="#f7cd8d"/><ellipse rx="32" ry="10" fill="none" stroke="#bb8058" stroke-width="2"/></g>
 <g id="book"><path fill="#1b554b" d="M-160-85L0-62 160-85V85L0 107-160 85Z"/><path fill="#fff8de" d="M0-69Q-48-123-148-101V65Q-35 54 0 93Q51 56 148 65V-101Q47-118 0-69Z"/><path stroke="#b69866" fill="none" stroke-width="3" d="M0-68V90M-118 10h67m-67 17h79M-118-7h70"/><circle cx="-82" cy="-52" r="23" fill="#ef9d48"/><path d="M22 32 64-40 84-5 99-30 130 32Z" fill="#508965"/></g>
 </defs><path fill="${sky}" d="M0 0h860v640H0z"/><path fill="${ground}" d="M0 317Q300 242 860 292V640H0Z"/>${body}<path fill="url(#dots)" d="M0 0h860v640H0z"/></svg>`
  return {
    caption,
    source,
    url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
  }
}
const school = `<path fill="#e6bb80" d="M254 230 602 153 807 226V376H254Z"/>
<path d="M235 227 599 133 835 220 817 236 595 166 240 250Z" fill="#7e4335"/>
<path d="M519 203h118v155H519Z" fill="#ae4b32"/><path d="M527 220h102v96H527Z" fill="#96b9aa"/>
<g fill="#456760" stroke="#ffebc5" stroke-width="9"><path d="M319 251h160v89H319zM671 243h100v88H671z"/><path d="M397 251v90m323-98v89"/></g>
<circle cx="546" cy="338" r="5" fill="#ffe5a7"/>`
const sandpit = `<ellipse cx="465" cy="432" rx="296" ry="117" fill="#ae7341"/><ellipse cx="465" cy="419" rx="293" ry="109" fill="#f3d49e"/>
<path d="M362 434Q489 321 572 447" fill="#dca765"/><path d="M472 434Q539 371 642 442" fill="#e4b578"/>
<path d="M300 354l19 88q36 20 74 0l16-88" fill="#b95635"/><ellipse cx="354" cy="354" rx="55" ry="15" fill="#873e31" stroke="#e27d58" stroke-width="5"/><path d="M304 356q43-116 101 0" fill="none" stroke="#574c37" stroke-width="5"/>
<g transform="translate(564 332) rotate(24)"><path d="M0 0v113" stroke="#785543" stroke-width="12"/><path d="M-26 92h52v27L0 145l-26-26z" fill="#336761"/><rect x="-20" y="-17" width="40" height="23" rx="8" fill="none" stroke="#336761" stroke-width="9"/></g>`
const yard = `<circle cx="607" cy="118" r="60" fill="#f5c173"/><path d="M0 266Q169 184 293 267T860 231V390H0Z" fill="#689371"/>
<use href="#tree" transform="translate(93 363) scale(1.12)"/><use href="#tree" transform="translate(727 325) scale(.89)"/><use href="#tree" transform="translate(826 395) scale(.68)"/>
<path d="M0 296Q212 252 432 361T860 297V640H0Z" fill="#b2c97b"/>
<g transform="translate(289 63) scale(.73)">${sandpit}</g>
<g fill="none" stroke-linecap="round" stroke-width="11"><path stroke="#a64f32" d="M192 353 284 194 388 353M239 354 340 194 435 353M285 193h55"/><path stroke="#e0a04a" d="M266 229h53m-72 34h49m-70 34h50m-73 34h56"/></g>
<path d="M-32 567Q420 464 917 530" stroke="#91ac68" stroke-width="44" fill="none"/>
<use href="#stump" x="94" y="509"/><use href="#stump" x="202" y="467"/><use href="#stump" x="308" y="442"/><use href="#stump" x="423" y="475"/><use href="#stump" x="534" y="500"/>
<use href="#tree" transform="translate(-28 522) scale(1.37)"/><use href="#tree" transform="translate(868 538) scale(1.5)"/>`
const snack = `<ellipse cx="431" cy="395" rx="335" ry="130" fill="#976047"/>
<ellipse cx="431" cy="378" rx="335" ry="125" fill="#edc991"/>
<ellipse cx="407" cy="383" rx="152" ry="72" fill="#fff7e6" stroke="#457469" stroke-width="12"/>
<g fill="#e7ab51" stroke="#bd7735" stroke-width="3" transform="rotate(-14 409 375)"><rect x="296" y="324" width="116" height="60" rx="9"/><rect x="320" y="345" width="116" height="60" rx="9"/></g>
<circle cx="477" cy="357" r="46" fill="#c14d30"/><path d="M479 325l-8-36" stroke="#523c2a" stroke-width="7"/><path d="M474 309Q484 272 526 284Q501 311 474 309" fill="#28614a"/>
<path d="M579 238l22 130q42 21 89-4l12-126" fill="#387579"/><ellipse cx="641" cy="237" rx="62" ry="20" fill="#174341" stroke="#79a798" stroke-width="7"/>`
const music = `<g transform="rotate(30 430 321)"><rect x="389" y="100" width="82" height="277" rx="23" fill="#74472c"/>
<rect x="380" y="61" width="100" height="111" rx="26" fill="#bb7542"/>
<path d="M430 264c-84-5-139 36-105 97 32 56-63 50-61 119 3 127 323 127 330 0 6-83-95-73-60-119 31-61-25-103-104-97" fill="#ce773b" stroke="#83472b" stroke-width="9"/>
<circle cx="430" cy="390" r="53" fill="#24483e" stroke="#f3c071" stroke-width="8"/><rect x="364" y="481" width="132" height="23" rx="9" fill="#694431"/>
<path d="M405 105v386m17 0V99m16 0v392m17 0V110" fill="none" stroke="#fff3c9" stroke-width="3"/></g>
<g fill="#315d4b"><path d="M204 227v-99l102-30v100h-12v-68l-76 22v75Z"/><ellipse cx="191" cy="227" rx="27" ry="17"/><ellipse cx="279" cy="198" rx="27" ry="17"/></g>`
const kitchen = `<path d="M140 293 401 92 703 293V506H140Z" fill="#dfa05d"/><path stroke="#914934" stroke-width="29" stroke-linejoin="round" fill="none" d="M88 307 401 79 755 304"/>
<rect x="247" y="250" width="374" height="159" fill="#4d7970"/><rect x="205" y="404" width="450" height="22" fill="#fff2cb"/>
<path fill="#c45435" d="M291 306h117v87H291Z"/><path stroke="#eab86d" stroke-width="12" d="M326 326l-25-98m52 95 24-79"/><path fill="#efd59e" d="M463 340h124q-60 122-124 0"/>`
export const bingDiagrams = {
  yard: art(
    ['户外活动区示意图', 'Outdoor play · illustration'],
    'yard',
    yard,
    '#c9e2d6',
    '#94b46a',
  ),
  entrance: art(
    ['入园场景示意图', 'Arrival · illustration'],
    'faq',
    school +
      '<path d="M521 359 650 359 792 640H0Z" fill="#f4dcac"/><use href="#tree" transform="translate(126 406) scale(1.04)"/>',
    '#cde5d8',
    '#91b073',
  ),
  kitchen: art(
    ['角色游戏示意图', 'Pretend play · illustration'],
    'overview',
    kitchen,
  ),
  sand: art(
    ['沙地材料示意图', 'Sand tools · illustration'],
    'sand',
    '<use href="#tree" transform="translate(658 296) scale(.78)"/><g transform="translate(-86 -146) scale(1.15)">' +
      sandpit +
      '</g>',
    '#dde8d3',
    '#aec986',
  ),
  tune: art(
    ['音乐活动示意图', 'Making music · illustration'],
    'music',
    music,
    '#dae6d4',
    '#b5c49e',
  ),
  snack: art(
    ['点心与交谈示意图', 'Snack and conversation · illustration'],
    'faq',
    snack,
  ),
  story: art(
    ['故事会示意图', 'Closing story · illustration'],
    'faq',
    '<ellipse cx="430" cy="423" rx="323" ry="116" fill="#c17b4f"/><use href="#book" transform="translate(432 330) rotate(-6) scale(1.62)"/>',
    '#cfe3d4',
    '#e3b176',
  ),
}
