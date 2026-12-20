import { readFileSync, writeFileSync } from 'node:fs'
import { LANGUAGES, textsDocumentId, textsFileUrl, createSanityClient } from './sanity-common.mjs'
import { textToList } from '../src/i18n/editorFields.js'

const isVercelBuild = Boolean(process.env.VERCEL)
const isPrebuild = process.argv.includes('--prebuild')

if (isPrebuild && !isVercelBuild) {
  console.log('[textos] Build local: se usan los JSON del repo (para traer los de Sanity: npm run textos:bajar).')
  process.exit(0)
}

function exitWithError(message) {
  console.error(`[textos] ${message}`)
  process.exit(1)
}

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

function mergeKnownFields(local, remote) {
  if (typeof local === 'string') return hasText(remote) ? remote : local
  if (Array.isArray(local)) {
    const isListOfStrings = typeof local[0] === 'string'
    if (isListOfStrings && hasText(remote)) return textToList(remote)
    if (!Array.isArray(remote) || remote.length === 0) return local
    return isListOfStrings ? remote.filter(hasText) : remote.map((item) => mergeKnownFields(local[0], item))
  }
  return Object.fromEntries(Object.entries(local).map(([key, value]) => [key, mergeKnownFields(value, remote?.[key])]))
}

const client = createSanityClient()
if (!client) exitWithError('Faltan SANITY_API_PROJECT_ID, SANITY_API_DATASET o SANITY_API_READ_TOKEN.')

let publishedDocuments
try {
  publishedDocuments = await client.fetch('*[_id in $ids]', { ids: LANGUAGES.map(textsDocumentId) })
} catch (error) {
  exitWithError(`No se pudo leer Sanity: ${error.message}`)
}

for (const lang of LANGUAGES) {
  const remoteTexts = publishedDocuments.find((document) => document._id === textsDocumentId(lang))
  if (!remoteTexts) exitWithError(`No existe el documento ${textsDocumentId(lang)} en Sanity.`)
  const localTexts = JSON.parse(readFileSync(textsFileUrl(lang), 'utf8'))
  writeFileSync(textsFileUrl(lang), JSON.stringify(mergeKnownFields(localTexts, remoteTexts), null, 2) + '\n')
  console.log(`[textos] ${lang}.json actualizado desde Sanity`)
}
