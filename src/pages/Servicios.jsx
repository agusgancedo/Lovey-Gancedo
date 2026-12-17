import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'

const areas = [
  {
    title: 'Marcas',
    items: [
      'Asesoramiento en la elección de marcas, eslóganes y símbolos publicitarios.',
      'Búsqueda de antecedentes y análisis de viabilidad del registro.',
      'Definición de las clases en que corresponde proteger productos y servicios.',
      'Preparación y presentación de solicitudes.',
      'Vigilancia durante la tramitación y respuesta a oposiciones de terceros.',
      'Avisos de vencimiento y renovación de registros.',
      'Contratos de cesión, licencia y transferencia de titularidad.',
    ],
  },
  {
    title: 'Patentes, modelos de utilidad, modelos y diseños industriales',
    items: [
      'Asesoramiento técnico sobre la protección adecuada para cada invento.',
      'Análisis de novedad y del estado de la técnica.',
      'Preparación de memorias descriptivas, planos y dibujos.',
      'Traducción de documentos de patentes.',
      'Contratos de licencia.',
      'Control del vencimiento y pago de anualidades.',
    ],
  },
  {
    title: 'Propiedad intelectual y derechos de autor',
    items: [
      'Asesoramiento sobre las formas de protección de las distintas obras.',
      'Preparación y presentación de depósitos de obras.',
      'Orientación ante posibles infracciones.',
      'Redacción de contratos de licencia.',
      'Avisos de vencimiento y renovación de depósitos.',
    ],
  },
  {
    title: 'Registro de dominios',
    items: [
      'Búsqueda de nombres de dominio.',
      'Tramitación de nombres de dominio.',
      'Defensa frente a solicitudes de terceros.',
      'Control de posibles afectaciones al nombre de dominio.',
    ],
  },
  {
    title: 'Transferencia de tecnología',
    items: [
      'Asesoramiento integral sobre acuerdos de transferencia de tecnología.',
      'Negociación y redacción del convenio.',
      'Tramitación ante los organismos que correspondan.',
    ],
  },
  {
    title: 'Asesoramiento jurídico judicial y extrajudicial',
    items: [
      'Contratos de licencia, confidencialidad, franquicia y transferencia.',
      'Asistencia en procesos de mediación y en la instancia judicial posterior.',
      'Seguimiento de litigios vinculados con la propiedad industrial e intelectual.',
      'Orientación ante infracciones y cuestiones de competencia desleal.',
    ],
  },
]

export default function Servicios() {
  return (
    <InnerPage title="Servicios" eyebrow="Áreas de trabajo">
      <div className="card-grid">
        {areas.map((area, i) => (
          <InfoCard
            key={area.title}
            number={String(i + 1).padStart(2, '0')}
            title={area.title}
            items={area.items}
            delay={(i % 2) * 90}
          />
        ))}
      </div>
    </InnerPage>
  )
}
