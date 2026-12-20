import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { esESLocale } from '@sanity/locale-es-es'
import { schemaTypes } from './schemaTypes/index.js'
import { projectId, dataset } from './env.js'

const TEXTS_TYPE = 'textos'
const EDITING_ACTIONS = ['publish', 'discardChanges', 'restore']

const TEXTS_DOCUMENTS = [
  { id: 'textos-es', title: 'Textos en español' },
  { id: 'textos-en', title: 'Textos en inglés' },
]

export default defineConfig({
  name: 'default',
  title: 'Lovey & Gancedo — Textos del sitio',
  projectId,
  dataset,
  plugins: [
    esESLocale(),
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items(
            TEXTS_DOCUMENTS.map(({ id, title }) =>
              S.listItem().title(title).id(id).child(S.document().schemaType(TEXTS_TYPE).documentId(id).title(title)),
            ),
          ),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== TEXTS_TYPE),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === TEXTS_TYPE
        ? actions.filter(({ action }) => EDITING_ACTIONS.includes(action))
        : actions,
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== TEXTS_TYPE),
  },
})
