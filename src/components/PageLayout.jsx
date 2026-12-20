import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useLanguage } from '../i18n/context.js'

const MAIN_CONTENT_ID = 'contenido'

function useScrollOnNavigate(pathname, hash) {
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
}

export default function PageLayout() {
  const { pathname, hash } = useLocation()
  const { t } = useLanguage()
  useScrollOnNavigate(pathname, hash)

  return (
    <div className="app">
      <a href={`#${MAIN_CONTENT_ID}`} className="skip-link">{t.common.skipToContent}</a>
      <Header />
      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        <div key={pathname} className="page-transition">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
