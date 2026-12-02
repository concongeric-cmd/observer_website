const simplifiedCharacters = {
  県: '县',
  宮: '宫',
  島: '岛',
  葉: '叶',
  東: '东',
  長: '长',
  岡: '冈',
  愛: '爱',
  賀: '贺',
  庫: '库',
  鳥: '鸟',
  広: '广',
  徳: '德',
  児: '儿',
  縄: '绳',
}

export function prefectureNameInChinese(name) {
  return name.replace(/[県宮島葉東長岡愛賀庫鳥広徳児縄]/gu, (character) => simplifiedCharacters[character])
}
