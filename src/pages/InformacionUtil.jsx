import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'

const groups = [
  {
    title: 'Legislación',
    items: [
      'Ley de Marcas',
      'Ley de Patentes de Invención y Modelos de Utilidad',
      'Ley de Transferencia de Tecnología',
      'Régimen de Modelos y Diseños Industriales',
      'Ley de Propiedad Intelectual',
    ],
  },
  { title: 'Clasificaciones', items: ['Clasificación de productos', 'Clasificación de servicios'] },
  { title: 'Boletines', items: ['Boletín de marcas', 'Boletín de patentes'] },
  {
    title: 'Introducción al derecho de la propiedad intelectual',
    items: ['Material introductorio a incorporar'],
  },
]

export default function InformacionUtil() {
  return (
    <InnerPage title="Información útil" eyebrow="Consulta y normativa">
      <div className="card-grid">
        {groups.map((group, i) => (
          <InfoCard key={group.title} title={group.title} items={group.items} delay={(i % 2) * 90} />
        ))}
      </div>
    </InnerPage>
  )
}
