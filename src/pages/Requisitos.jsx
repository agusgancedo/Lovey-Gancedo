import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'

const registros = [
  'Registro de marcas',
  'Registro de patentes y modelos de utilidad; modelos y diseños industriales',
  'Registro de nombres de dominio',
  'Depósito en derecho de autor',
]

const poderes = ['Poder en español', 'Poder en portugués', 'Poder en inglés', 'Poder en francés']

export default function Requisitos() {
  return (
    <InnerPage title="Requisitos" eyebrow="Documentación necesaria">
      <div className="card-grid">
        <InfoCard
          title="Requisitos por tipo de trámite"
          text="Detalle de la documentación y los datos necesarios para cada registro, a completar."
          items={registros}
        />
        <InfoCard
          title="Poderes"
          text="Modelos de poder disponibles según el idioma, a incorporar."
          items={poderes}
          delay={90}
        />
      </div>
    </InnerPage>
  )
}
