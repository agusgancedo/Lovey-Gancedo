import { createClient } from '@sanity/client'

export const LANGUAGES = ['es', 'en']

export const textsDocumentId = (lang) => `textos-${lang}`

export const textsFileUrl = (lang) => new URL(`../src/i18n/${lang}.json`, import.meta.url)

export function createSanityClient({ canWrite = false } = {}) {
  const { SANITY_API_PROJECT_ID, SANITY_API_DATASET, SANITY_API_READ_TOKEN, SANITY_API_WRITE_TOKEN } = process.env
  const token = canWrite ? SANITY_API_WRITE_TOKEN : SANITY_API_READ_TOKEN
  if (!SANITY_API_PROJECT_ID || !SANITY_API_DATASET || !token) return null
  return createClient({
    projectId: SANITY_API_PROJECT_ID,
    dataset: SANITY_API_DATASET,
    token,
    apiVersion: '2025-01-01',
    useCdn: false,
    perspective: 'published',
  })
}
