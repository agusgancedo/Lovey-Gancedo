import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes/index.js'
import { projectId, dataset } from './env.js'

// Solo dos documentos fijos: los textos en cada idioma. No se crean ni se borran documentos.
const SINGLETONS = [
  { id: 'textos-es', title: 'Textos en español' },
  { id: 'textos-en', title: 'Textos en inglés' },
]

export default defineConfig({
  name: 'default',
  title: 'Lovey & Gancedo — Textos del sitio',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items(
            SINGLETONS.map(({ id, title }) =>
              S.listItem().title(title).id(id).child(S.document().schemaType('textos').documentId(id).title(title)),
            ),
          ),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== 'textos'),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === 'textos'
        ? actions.filter(({ action }) => ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== 'textos'),
  },
})
