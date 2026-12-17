import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Empresa() {
  return (
    <InnerPage title="La empresa" eyebrow="Lovey & Gancedo">
      <Reveal className="prose prose--lead">
        <p>
          Lovey &amp; Gancedo es un estudio dedicado a la propiedad intelectual. Acompañamos a empresas y a
          inventores en la protección de sus marcas, patentes de invención, modelos y diseños industriales.
        </p>
        <p>
          Entendemos que lanzar un producto o un servicio al mercado supone una inversión importante. Por eso la
          custodia y la defensa del patrimonio industrial e intelectual de cada cliente es el centro de nuestro
          trabajo, desde el primer análisis hasta el seguimiento de cada trámite.
        </p>
        <p>
          Trabajamos con atención personalizada y con información clara en cada etapa, para que las decisiones sobre
          la propiedad intelectual se tomen con respaldo y sin demoras innecesarias.
        </p>
        <p>
          Cuando un proyecto trasciende las fronteras, coordinamos la gestión de los derechos en otros países junto
          con profesionales especializados.
        </p>
      </Reveal>

      <Reveal className="members" delay={100}>
        <h2 className="members__title">Membresías nacionales e internacionales</h2>
        <ul className="members__list">
          <li>Asociación nacional de la especialidad — a completar</li>
          <li>Asociación interamericana de la especialidad — a completar</li>
          <li>Asociación internacional de la especialidad — a completar</li>
        </ul>
      </Reveal>
    </InnerPage>
  )
}
