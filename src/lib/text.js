function words(text) {
  return text.split(/\s+/).filter(Boolean).map((word) => ({ text: word, em: false, tail: '' }))
}

/**
 * Splits `text` into word units. The first occurrence of `emphasis` becomes one unit with
 * `em: true`; punctuation glued to it (e.g. the "." in "momen.") is kept in `tail`, upright.
 */
export function splitWords(text, emphasis) {
  const index = emphasis ? text.indexOf(emphasis) : -1
  if (index < 0) return words(text)
  const after = text.slice(index + emphasis.length)
  const tail = after.match(/^\S*/)[0]
  return [
    ...words(text.slice(0, index)),
    { text: emphasis, em: true, tail },
    ...words(after.slice(tail.length)),
  ]
}
