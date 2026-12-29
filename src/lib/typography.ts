const NBSP = '\u00a0'

/** Keeps "15 000 DA", "244 cm" and French punctuation together at the end of a line. */
export const tidy = (text: string) =>
  text
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
    .replace(/(\d) (?=(?:DA|DZD|دج|cm|mm|m²|m|h|سم|مم|م)(?![\p{L}]))/gu, `$1${NBSP}`)
    .replace(/ (?=[:;?!»])/g, NBSP)
    .replace(/« /g, `«${NBSP}`)
