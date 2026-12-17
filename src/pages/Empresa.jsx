import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../i18n/context.js'

export default function Empresa() {
  const { t } = useLanguage()
  const page = t.empresa

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <Reveal className="prose prose--lead">
        {page.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Reveal>

      <Reveal className="members" delay={100}>
        <h2 className="members__title">{page.membersTitle}</h2>
        <ul className="members__list">
          {page.members.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </InnerPage>
  )
}
