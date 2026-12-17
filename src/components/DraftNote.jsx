import { useLanguage } from '../i18n/context.js'

// Aviso visible mientras el texto sea provisorio. Quitar cuando se cargue el contenido oficial.
export default function DraftNote() {
  const { t } = useLanguage()
  return (
    <p className="draft-note" role="note">
      {t.common.draftNote}
    </p>
  )
}
