import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'

export default function Requisitos() {
  const { t } = useLanguage()
  const page = t.requisitos

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        <InfoCard title={page.registrosTitle} text={page.registrosText} items={page.registros} />
        <InfoCard title={page.poderesTitle} text={page.poderesText} items={page.poderes} delay={90} />
      </div>
    </InnerPage>
  )
}
