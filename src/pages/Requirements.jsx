import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'
import { twoColumnStaggerDelay } from '../utils/cards.js'

export default function Requirements() {
  const { t } = useLanguage()
  const { title, eyebrow, procedures, powersOfAttorney } = t.requirements

  return (
    <InnerPage title={title} eyebrow={eyebrow}>
      <div className="card-grid">
        {procedures.map((procedure, index) => (
          <InfoCard
            key={procedure.title}
            title={procedure.title}
            items={procedure.items}
            delay={twoColumnStaggerDelay(index)}
          />
        ))}
        <InfoCard
          title={powersOfAttorney.title}
          text={powersOfAttorney.text}
          items={powersOfAttorney.items}
          delay={twoColumnStaggerDelay(procedures.length)}
        />
      </div>
    </InnerPage>
  )
}
