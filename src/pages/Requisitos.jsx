import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'

export default function Requisitos() {
  const { t } = useLanguage()
  const page = t.requisitos

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        {page.tramites.map((tramite, i) => (
          <InfoCard key={tramite.title} title={tramite.title} items={tramite.items} delay={(i % 2) * 90} />
        ))}
        <InfoCard
          title={page.poderesTitle}
          text={page.poderesText}
          items={page.poderes}
          delay={(page.tramites.length % 2) * 90}
        />
      </div>
    </InnerPage>
  )
}
