import { MapPin, Phone, Mail } from 'lucide-react'
import { contactInfo } from '../data/contactInfo.js'

export default function ContactItems({ iconSize }) {
  const { address, phone, email } = contactInfo
  return (
    <>
      <li>
        <MapPin size={iconSize} aria-hidden="true" />
        <span>{address}</span>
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
