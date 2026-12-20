// Baja los textos publicados en Sanity y los escribe en src/i18n/es.json y en.json.
// En Vercel corre antes de cada build (prebuild). En local: npm run textos:bajar.
// Si a Sanity le falta algún campo, se conserva el valor que ya estaba en el JSON.
import { readFileSync, writeFileSync } from 'node:fs'
import { LANGS, docId, sanityClient } from './sanity-common.mjs'

const onVercel = Boolean(process.env.VERCEL)
const isPrebuild = process.argv.includes('--prebuild')

if (isPrebuild && !onVercel) {
  console.log('[textos] Build local: se usan los JSON del repo (para traer los de Sanity: npm run textos:bajar).')
  process.exit(0)
}

function fail(message) {
  console.error(`[textos] ${message}`)
  // En Vercel se corta el build: así sigue online la versión anterior en lugar de publicar textos viejos.
  process.exit(1)
}

// Toma de Sanity solo lo que existe en la estructura del sitio.
function merge(base, remote) {
  if (typeof base === 'string') return typeof remote === 'string' && remote.trim() ? remote : base
  if (Array.isArray(base)) {
    if (!Array.isArray(remote) || remote.length === 0) return base
    const template = base[0]
    return remote.map((item) => (typeof template === 'string' ? merge('', item) || '' : merge(template, item))).filter(
      (item) => item !== '',
    )
  }
  return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, merge(v, remote?.[k])]))
}

const client = sanityClient()
if (!client) fail('Faltan SANITY_API_PROJECT_ID, SANITY_API_DATASET o SANITY_API_READ_TOKEN.')

let docs
try {
  docs = await client.fetch('*[_id in $ids]', { ids: LANGS.map(docId) })
} catch (error) {
  fail(`No se pudo leer Sanity: ${error.message}`)
}

for (const lang of LANGS) {
  const remote = docs.find((d) => d._id === docId(lang))
  if (!remote) fail(`No existe el documento ${docId(lang)} en Sanity.`)
  const file = new URL(`../src/i18n/${lang}.json`, import.meta.url)
  const base = JSON.parse(readFileSync(file, 'utf8'))
  writeFileSync(file, JSON.stringify(merge(base, remote), null, 2) + '\n')
  console.log(`[textos] ${lang}.json actualizado desde Sanity`)
}
