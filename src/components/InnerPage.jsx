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
        <div className="container">{children}</div>
      </section>
    </>
  )
}
