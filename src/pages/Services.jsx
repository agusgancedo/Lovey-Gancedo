import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'
import { cardNumber, twoColumnStaggerDelay } from '../utils/cards.js'

export default function Services() {
  const { t } = useLanguage()
  const page = t.services

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        {page.areas.map((area, index) => (
          <InfoCard
            key={area.title}
            number={cardNumber(index)}
            title={area.title}
            items={area.items}
            delay={twoColumnStaggerDelay(index)}
          />
        ))}
      </div>
    </InnerPage>
  )
}
