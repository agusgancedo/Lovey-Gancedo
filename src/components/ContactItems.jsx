import { MapPin, Phone, Mail } from 'lucide-react'
import { contactInfo } from '../data/contactInfo.js'
import { useLanguage } from '../i18n/context.js'

export default function ContactItems({ iconSize }) {
  const { lang } = useLanguage()
  const { address, phone, email } = contactInfo
  return (
    <>
      <li>
        <MapPin size={iconSize} aria-hidden="true" />
        <span>{address[lang]}</span>
      </li>
      <li>
        <Phone size={iconSize} aria-hidden="true" />
        <span>{phone}</span>
      </li>
      <li>
        <Mail size={iconSize} aria-hidden="true" />
        <a href={`mailto:${email}`}>{email}</a>
      </li>
    </>
  )
}
