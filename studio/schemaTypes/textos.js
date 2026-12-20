import { defineType } from 'sanity'
import spanishTexts from '../../src/i18n/es.json'
import { isHiddenFromEditors, isParagraphList } from '../../src/i18n/editorFields.js'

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
  common: 'Botones',
  'common.contact': 'Botón "Contacto"',
  footer: 'Pie de página',
  'footer.tagline': 'Frase debajo del logo',
  'footer.sectionsTitle': 'Título "Secciones"',
  'footer.contactTitle': 'Título "Contacto"',
  'footer.languageTitle': 'Título "Idioma"',
  'footer.rights': 'Derechos reservados',
  home: 'Inicio',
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
  'links.offices': 'Organismos',
  'links.offices.inpi': 'INPI',
  'links.offices.ompi': 'OMPI / WIPO',
  'links.offices.epo': 'EPO',
  'links.offices.uspto': 'USPTO',
}

const FIELD_LABELS_BY_NAME = {
  title: 'Título',
  eyebrow: 'Antetítulo',
  acronym: 'Sigla',
  name: 'Nombre',
  description: 'Descripción',
}

const PAGE_TABS = [
  { name: 'home', title: 'Inicio', default: true },
  { name: 'company', title: 'La empresa' },
  { name: 'services', title: 'Servicios' },
  { name: 'usefulInfo', title: 'Información útil' },
  { name: 'requirements', title: 'Requisitos' },
  { name: 'links', title: 'Links' },
  { name: 'general', title: 'Menú y pie de página' },
]

const LONG_TEXT_MIN_LENGTH = 70

const labelFor = (path, name) => FIELD_LABELS_BY_PATH[path] ?? FIELD_LABELS_BY_NAME[name] ?? name
const tabFor = (key) => (PAGE_TABS.some((tab) => tab.name === key) ? key : 'general')
const required = (rule) => rule.required()

function textField(name, title, value) {
  const isLong = value.length > LONG_TEXT_MIN_LENGTH
  return { name, title, type: isLong ? 'text' : 'string', ...(isLong && { rows: 3 }), validation: required }
}

function listAsTextField(name, title, items, path) {
  const isParagraphs = isParagraphList(path)
  return {
    name,
    title,
    type: 'text',
    rows: isParagraphs ? items.length * 4 : items.length + 1,
    description: isParagraphs ? 'Separá los párrafos con una línea en blanco.' : 'Un ítem por línea.',
    validation: required,
  }
}

function fieldsOf(object, parentPath) {
  return Object.entries(object)
    .map(([key, value]) => [key, value, parentPath ? `${parentPath}.${key}` : key])
    .filter(([, , path]) => !isHiddenFromEditors(path))
    .map(([key, value, path]) => fieldFor(key, value, path))
}

function fieldFor(name, value, path) {
  const title = labelFor(path, name)

  if (typeof value === 'string') return textField(name, title, value)

  if (Array.isArray(value)) {
    const sample = value[0]
    if (typeof sample === 'string') return listAsTextField(name, title, value, path)
    return {
      name,
      title,
      type: 'array',
      of: [{ type: 'object', name: 'item', fields: fieldsOf(sample, `${path}[]`), preview: { select: { title: 'title' } } }],
      validation: (rule) => rule.required().min(1),
    }
  }

  return { name, title, type: 'object', fields: fieldsOf(value, path) }
}

export default defineType({
  name: 'textos',
  title: 'Textos del sitio',
  type: 'document',
  groups: PAGE_TABS,
  fields: fieldsOf(spanishTexts, '').map((field) => ({ ...field, group: tabFor(field.name) })),
  preview: {
    select: { id: '_id' },
    prepare: ({ id }) => ({ title: id?.endsWith('en') ? 'Textos en inglés' : 'Textos en español' }),
  },
})
