const FIELDS_HIDDEN_FROM_EDITORS = [
  'common.skipToContent',
  'common.openMenu',
  'common.closeMenu',
  'common.mainNavLabel',
  'common.languageSelectorLabel',
  'common.logoLabel',
  'footer.navLabel',
  'home.heroAlt',
  'links.opensInNewTab',
  'notFound',
]

export const isHiddenFromEditors = (path) => FIELDS_HIDDEN_FROM_EDITORS.includes(path)

export const isParagraphList = (path) => /paragraphs$/i.test(path)

export const listToText = (items, path) => items.join(isParagraphList(path) ? '\n\n' : '\n')

export const textToList = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
