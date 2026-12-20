// Documento "textos": uno por idioma (ids textos-es y textos-en).
// Los campos se generan a partir de la estructura de src/i18n/es.json,
// así el formulario siempre coincide con lo que usa el sitio.
import { defineType } from 'sanity'
import base from '../../src/i18n/es.json'

// Nombres que ve el cliente en el panel. La clave es la ruta del campo ([] = ítem de lista).
const LABELS = {
  meta: 'Pestaña del navegador y buscadores',
  'meta.title': 'Título de la pestaña',
  'meta.description': 'Descripción para buscadores',
  nav: 'Menú',
  'nav.empresa': 'La empresa',
  'nav.servicios': 'Servicios',
  'nav.informacionUtil': 'Información útil',
  'nav.requisitos': 'Requisitos',
  'nav.links': 'Links',
  common: 'Textos generales',
  'common.contact': 'Botón "Contacto"',
  'common.skipToContent': 'Saltar al contenido (accesibilidad)',
  'common.openMenu': 'Abrir menú (accesibilidad)',
  'common.closeMenu': 'Cerrar menú (accesibilidad)',
  'common.mainNav': 'Nombre del menú (accesibilidad)',
  'common.language': 'Nombre del selector de idioma (accesibilidad)',
  'common.logoLabel': 'Logo (accesibilidad)',
  footer: 'Pie de página',
  'footer.note': 'Frase debajo del logo',
  'footer.navLabel': 'Nombre del pie (accesibilidad)',
  'footer.sections': 'Título "Secciones"',
  'footer.contact': 'Título "Contacto"',
  'footer.language': 'Título "Idioma"',
  'footer.rights': 'Derechos reservados',
  home: 'Inicio',
  'home.heroAlt': 'Descripción de la foto principal (accesibilidad)',
  'home.lead': 'Subtítulo de la portada',
  'home.viewServices': 'Botón "Ver servicios"',
  'home.introEyebrow': 'Introducción: antetítulo',
  'home.introTitle': 'Introducción: título',
  'home.intro': 'Introducción: párrafos',
  'home.exploreEyebrow': 'Secciones: antetítulo',
  'home.exploreTitle': 'Secciones: título',
  'home.cardHints': 'Secciones: descripción de cada tarjeta',
  'home.cardHints.servicios': 'Servicios',
  'home.cardHints.informacionUtil': 'Información útil',
  'home.cardHints.requisitos': 'Requisitos',
  'home.cardHints.links': 'Links',
  'home.contactEyebrow': 'Contacto: antetítulo',
  'home.contactTitle': 'Contacto: título',
  empresa: 'La empresa',
  'empresa.title': 'Título',
  'empresa.eyebrow': 'Antetítulo',
  'empresa.paragraphs': 'Párrafos',
  servicios: 'Servicios',
  'servicios.title': 'Título',
  'servicios.eyebrow': 'Antetítulo',
  'servicios.areas': 'Áreas de trabajo',
  'servicios.areas[].title': 'Nombre del área',
  'servicios.areas[].items': 'Servicios incluidos',
  informacionUtil: 'Información útil',
  'informacionUtil.title': 'Título',
  'informacionUtil.eyebrow': 'Antetítulo',
  'informacionUtil.groups': 'Grupos',
  'informacionUtil.groups[].title': 'Título del grupo',
  'informacionUtil.groups[].items': 'Ítems',
  requisitos: 'Requisitos',
  'requisitos.title': 'Título',
  'requisitos.eyebrow': 'Antetítulo',
  'requisitos.tramites': 'Trámites',
  'requisitos.tramites[].title': 'Nombre del trámite',
  'requisitos.tramites[].items': 'Documentación necesaria',
  'requisitos.poderesTitle': 'Poderes: título',
  'requisitos.poderesText': 'Poderes: texto',
  'requisitos.poderes': 'Poderes: lista',
  links: 'Links',
  'links.title': 'Título',
  'links.eyebrow': 'Antetítulo',
  'links.visit': 'Botón "Visitar sitio"',
  'links.newTab': 'Aviso "se abre en una pestaña nueva" (accesibilidad)',
  'links.organismos': 'Organismos',
  'links.organismos.inpi': 'INPI',
  'links.organismos.ompi': 'OMPI / WIPO',
  'links.organismos.epo': 'EPO',
  'links.organismos.uspto': 'USPTO',
  sigla: 'Sigla',
  nombre: 'Nombre',
  descripcion: 'Descripción',
  notFound: 'Página no encontrada (404)',
  'notFound.title': 'Título',
  'notFound.eyebrow': 'Antetítulo',
  'notFound.back': 'Botón "Volver al inicio"',
}

const label = (path, name) => LABELS[path] ?? LABELS[name] ?? name

function field(name, value, path) {
  const title = label(path, name)

  if (typeof value === 'string') {
    const long = value.length > 70
    return {
      name,
      title,
      type: long ? 'text' : 'string',
      ...(long && { rows: 3 }),
      validation: (rule) => rule.required(),
    }
  }

  if (Array.isArray(value)) {
    const first = value[0]
    const of =
      typeof first === 'string'
        ? [{ type: 'text', rows: 2 }]
        : [
            {
              type: 'object',
              name: 'item',
              fields: Object.entries(first).map(([k, v]) => field(k, v, `${path}[].${k}`)),
              preview: { select: { title: 'title' } },
            },
          ]
    return { name, title, type: 'array', of, validation: (rule) => rule.required().min(1) }
  }

  return {
    name,
    title,
    type: 'object',
    options: { collapsible: true, collapsed: !path.includes('.') },
    fields: Object.entries(value).map(([k, v]) => field(k, v, `${path}.${k}`)),
  }
}

export default defineType({
  name: 'textos',
  title: 'Textos del sitio',
  type: 'document',
  fields: Object.entries(base).map(([key, value]) => field(key, value, key)),
  preview: {
    select: { id: '_id' },
    prepare: ({ id }) => ({ title: id?.endsWith('en') ? 'Textos en inglés' : 'Textos en español' }),
  },
})
