// TEMPORAL: texto de relleno (lorem ipsum) para previsualizar la tipografía y el ancho de lectura.
const loremParagraphs = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
]

// Estructura común de las páginas internas: encabezado de sección + contenedor de contenido.
export default function InnerPage({ title, eyebrow, children }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="page-hero__title">{title}</h1>
          <span className="rule" aria-hidden="true" />
        </div>
      </section>
      <section className="page-body">
        <div className="container">
          {children ?? (
            <div className="prose">
              {loremParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
