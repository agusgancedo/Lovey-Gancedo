import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'

export default function Servicios() {
  const { t } = useLanguage()
  const page = t.servicios

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        {page.areas.map((area, i) => (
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
