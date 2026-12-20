import { readFileSync } from 'node:fs'
import { LANGUAGES, textsDocumentId, textsFileUrl, createSanityClient } from './sanity-common.mjs'

const client = createSanityClient({ canWrite: true })
if (!client) {
  console.error('Faltan SANITY_API_PROJECT_ID, SANITY_API_DATASET o SANITY_API_WRITE_TOKEN (corré "vercel env pull").')
  process.exit(1)
}

function addSanityArrayKeys(value) {
  if (Array.isArray(value)) {
    return value.map((item, index) =>
      typeof item === 'object' ? { _key: `k${index}`, ...addSanityArrayKeys(item) } : item,
    )
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, addSanityArrayKeys(child)]))
  }
  return value
}

for (const lang of LANGUAGES) {
  const localTexts = JSON.parse(readFileSync(textsFileUrl(lang), 'utf8'))
  await client.createOrReplace({ _id: textsDocumentId(lang), _type: 'textos', ...addSanityArrayKeys(localTexts) })
  console.log(`[textos] ${textsDocumentId(lang)} subido a Sanity`)
}
