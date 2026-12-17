import Reveal from './Reveal.jsx'

// Tarjeta de contenido: título, texto opcional y lista de ítems.
export default function InfoCard({ number, title, text, items = [], delay = 0, children }) {
  return (
    <Reveal as="article" className="info-card" delay={delay}>
      {number && <span className="info-card__num" aria-hidden="true">{number}</span>}
      <h2 className="info-card__title">{title}</h2>
      {text && <p className="info-card__text">{text}</p>}
      {items.length > 0 && (
        <ul className="checklist">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {children}
    </Reveal>
  )
}
