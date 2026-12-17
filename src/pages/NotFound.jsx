import { Link } from 'react-router-dom'
import InnerPage from '../components/InnerPage.jsx'
import { useLanguage } from '../i18n/context.js'

export default function NotFound() {
  const { t } = useLanguage()
  const page = t.notFound

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <p><Link to="/" className="btn btn--primary">{page.back}</Link></p>
    </InnerPage>
  )
}
