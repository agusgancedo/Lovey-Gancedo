import { createClient } from '@sanity/client'

export const LANGS = ['es', 'en']
export const docId = (lang) => `textos-${lang}`

export function sanityClient({ write = false } = {}) {
  const projectId = process.env.SANITY_API_PROJECT_ID
  const dataset = process.env.SANITY_API_DATASET
  const token = write ? process.env.SANITY_API_WRITE_TOKEN : process.env.SANITY_API_READ_TOKEN
  if (!projectId || !dataset || !token) return null
  return createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false, perspective: 'published' })
}
