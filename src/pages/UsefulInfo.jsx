import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'
import { twoColumnStaggerDelay } from '../utils/cards.js'

export default function UsefulInfo() {
  const { t } = useLanguage()
  const page = t.usefulInfo

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        {page.groups.map((group, index) => (
          <InfoCard key={group.title} title={group.title} items={group.items} delay={twoColumnStaggerDelay(index)} />
        ))}
      </div>
    </InnerPage>
  )
}
