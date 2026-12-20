// Sube src/i18n/es.json y en.json a Sanity (reemplaza los documentos textos-es y textos-en).
// Uso: npm run textos:subir. Pensado para la carga inicial; después se edita desde el panel.
import { readFileSync } from 'node:fs'
import { LANGS, docId, sanityClient } from './sanity-common.mjs'

const client = sanityClient({ write: true })
if (!client) {
  console.error('Faltan SANITY_API_PROJECT_ID, SANITY_API_DATASET o SANITY_API_WRITE_TOKEN (corré "vercel env pull").')
  process.exit(1)
}

// Sanity necesita una _key en cada objeto dentro de una lista.
const withKeys = (value) => {
  if (Array.isArray(value)) {
    return value.map((item, i) => (typeof item === 'object' ? { _key: `k${i}`, ...withKeys(item) } : item))
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v)]))
  }
  return value
}

for (const lang of LANGS) {
  const texts = JSON.parse(readFileSync(new URL(`../src/i18n/${lang}.json`, import.meta.url), 'utf8'))
  await client.createOrReplace({ _id: docId(lang), _type: 'textos', ...withKeys(texts) })
  console.log(`Subido ${docId(lang)}`)
}
