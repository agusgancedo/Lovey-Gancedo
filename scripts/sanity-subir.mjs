import { readFileSync } from 'node:fs'
import { LANGUAGES, textsDocumentId, textsFileUrl, createSanityClient } from './sanity-common.mjs'
import { isHiddenFromEditors, listToText } from '../src/i18n/editorFields.js'

const client = createSanityClient({ canWrite: true })
if (!client) {
  console.error('Faltan SANITY_API_PROJECT_ID, SANITY_API_DATASET o SANITY_API_WRITE_TOKEN (corré "vercel env pull").')
  process.exit(1)
}

const isListOfStrings = (value) => Array.isArray(value) && typeof value[0] === 'string'

function toEditorValue(value, path) {
  if (isListOfStrings(value)) return listToText(value, path)
  if (Array.isArray(value)) {
    return value.map((item, index) => ({ _key: `k${index}`, ...toEditorValue(item, `${path}[]`) }))
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, child]) => [key, child, path ? `${path}.${key}` : key])
        .filter(([, , childPath]) => !isHiddenFromEditors(childPath))
        .map(([key, child, childPath]) => [key, toEditorValue(child, childPath)]),
    )
  }
  return value
}

for (const lang of LANGUAGES) {
  const localTexts = JSON.parse(readFileSync(textsFileUrl(lang), 'utf8'))
  await client.createOrReplace({ _id: textsDocumentId(lang), _type: 'textos', ...toEditorValue(localTexts, '') })
  console.log(`[textos] ${textsDocumentId(lang)} subido a Sanity`)
}
