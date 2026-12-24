import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../i18n/context.js'

export default function Company() {
  const { t } = useLanguage()
  const page = t.company

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <Reveal className="prose prose--all-lead">
        {page.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
    </InnerPage>
  )
}
