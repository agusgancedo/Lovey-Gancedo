import { defineType } from 'sanity'
import spanishTexts from '../../src/i18n/es.json'

const FIELD_LABELS_BY_PATH = {
  meta: 'Pestaña del navegador y buscadores',
  'meta.title': 'Título de la pestaña',
  'meta.description': 'Descripción para buscadores',
  nav: 'Menú',
  'nav.company': 'La empresa',
  'nav.services': 'Servicios',
  'nav.usefulInfo': 'Información útil',
  'nav.requirements': 'Requisitos',
  'nav.links': 'Links',
  common: 'Textos generales',
  'common.contact': 'Botón "Contacto"',
  'common.skipToContent': 'Saltar al contenido (accesibilidad)',
  'common.openMenu': 'Abrir menú (accesibilidad)',
  'common.closeMenu': 'Cerrar menú (accesibilidad)',
  'common.mainNavLabel': 'Nombre del menú (accesibilidad)',
  'common.languageSelectorLabel': 'Nombre del selector de idioma (accesibilidad)',
  'common.logoLabel': 'Logo (accesibilidad)',
  footer: 'Pie de página',
  'footer.tagline': 'Frase debajo del logo',
  'footer.navLabel': 'Nombre del pie (accesibilidad)',
  'footer.sectionsTitle': 'Título "Secciones"',
  'footer.contactTitle': 'Título "Contacto"',
  'footer.languageTitle': 'Título "Idioma"',
  'footer.rights': 'Derechos reservados',
  home: 'Inicio',
  'home.heroAlt': 'Descripción de la foto principal (accesibilidad)',
  'home.lead': 'Subtítulo de la portada',
  'home.viewServices': 'Botón "Ver servicios"',
  'home.introEyebrow': 'Introducción: antetítulo',
  'home.introTitle': 'Introducción: título',
  'home.introParagraphs': 'Introducción: párrafos',
  'home.exploreEyebrow': 'Secciones: antetítulo',
  'home.exploreTitle': 'Secciones: título',
  'home.sectionHints': 'Secciones: descripción de cada tarjeta',
  'home.sectionHints.services': 'Servicios',
  'home.sectionHints.usefulInfo': 'Información útil',
  'home.sectionHints.requirements': 'Requisitos',
  'home.sectionHints.links': 'Links',
  'home.contactEyebrow': 'Contacto: antetítulo',
  'home.contactTitle': 'Contacto: título',
  company: 'La empresa',
  'company.paragraphs': 'Párrafos',
  services: 'Servicios',
  'services.areas': 'Áreas de trabajo',
  'services.areas[].title': 'Nombre del área',
  'services.areas[].items': 'Servicios incluidos',
  usefulInfo: 'Información útil',
  'usefulInfo.groups': 'Grupos',
  'usefulInfo.groups[].title': 'Título del grupo',
  'usefulInfo.groups[].items': 'Ítems',
  requirements: 'Requisitos',
  'requirements.procedures': 'Trámites',
  'requirements.procedures[].title': 'Nombre del trámite',
  'requirements.procedures[].items': 'Documentación necesaria',
  'requirements.powersOfAttorney': 'Poderes',
  'requirements.powersOfAttorney.text': 'Texto',
  'requirements.powersOfAttorney.items': 'Lista',
  links: 'Links',
  'links.visitSite': 'Botón "Visitar sitio"',
  'links.opensInNewTab': 'Aviso "se abre en una pestaña nueva" (accesibilidad)',
  'links.offices': 'Organismos',
  'links.offices.inpi': 'INPI',
  'links.offices.ompi': 'OMPI / WIPO',
  'links.offices.epo': 'EPO',
  'links.offices.uspto': 'USPTO',
  notFound: 'Página no encontrada (404)',
  'notFound.back': 'Botón "Volver al inicio"',
}

const FIELD_LABELS_BY_NAME = {
  title: 'Título',
  eyebrow: 'Antetítulo',
  acronym: 'Sigla',
  name: 'Nombre',
  description: 'Descripción',
}

const LONG_TEXT_MIN_LENGTH = 70

const labelFor = (path, name) => FIELD_LABELS_BY_PATH[path] ?? FIELD_LABELS_BY_NAME[name] ?? name
const isTopLevel = (path) => !path.includes('.')

function fieldFor(name, value, path) {
  const title = labelFor(path, name)

  if (typeof value === 'string') {
    const isLong = value.length > LONG_TEXT_MIN_LENGTH
    return {
      name,
      title,
      type: isLong ? 'text' : 'string',
      ...(isLong && { rows: 3 }),
      validation: (rule) => rule.required(),
    }
  }

  if (Array.isArray(value)) {
    const sample = value[0]
    const of =
      typeof sample === 'string'
        ? [{ type: 'text', rows: 2 }]
        : [
            {
              type: 'object',
              name: 'item',
              fields: Object.entries(sample).map(([key, child]) => fieldFor(key, child, `${path}[].${key}`)),
              preview: { select: { title: 'title' } },
            },
          ]
    return { name, title, type: 'array', of, validation: (rule) => rule.required().min(1) }
  }

  return {
    name,
    title,
    type: 'object',
    options: { collapsible: true, collapsed: isTopLevel(path) },
    fields: Object.entries(value).map(([key, child]) => fieldFor(key, child, `${path}.${key}`)),
  }
}

export default defineType({
  name: 'textos',
  title: 'Textos del sitio',
  type: 'document',
  fields: Object.entries(spanishTexts).map(([key, value]) => fieldFor(key, value, key)),
  preview: {
    select: { id: '_id' },
    prepare: ({ id }) => ({ title: id?.endsWith('en') ? 'Textos en inglés' : 'Textos en español' }),
  },
})
