import InnerPage from '../components/InnerPage.jsx'
import InfoCard from '../components/InfoCard.jsx'
import { useLanguage } from '../i18n/context.js'

export default function InformacionUtil() {
  const { t } = useLanguage()
  const page = t.informacionUtil

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <div className="card-grid">
        {page.groups.map((group, i) => (
          <InfoCard key={group.title} title={group.title} items={group.items} delay={(i % 2) * 90} />
        ))}
      </div>
    </InnerPage>
  )
}
