import { matchesSearch } from './search'

const simplifiedCharacters = {
  県: '县',
  縣: '县',
  宮: '宫',
  島: '岛',
  葉: '叶',
  東: '东',
  長: '长',
  岡: '冈',
  愛: '爱',
  馬: '马',
  賀: '贺',
  庫: '库',
  鳥: '鸟',
  広: '广',
  廣: '广',
  徳: '德',
  児: '儿',
  兒: '儿',
  沖: '冲',
  縄: '绳',
  繩: '绳',
}

export function prefectureNameInChinese(name) {
  return name.replace(/\p{Script=Han}/gu, (character) => simplifiedCharacters[character] ?? character)
}

export function prefectureSearch(names, terms) {
  if (!terms.length) return () => true

  const normalizedTerms = terms.map(prefectureNameInChinese)
  const query = normalizedTerms.join(' ')
  const exactName = names.find(([name]) => {
    const chinese = prefectureNameInChinese(name)
    return query === chinese || query === chinese.replace(/[都府县]$/u, '')
  })

  return ([name, english]) =>
    exactName
      ? name === exactName[0]
      : matchesSearch([prefectureNameInChinese(name), english], normalizedTerms)
}
