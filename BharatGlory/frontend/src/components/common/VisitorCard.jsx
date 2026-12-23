export function VisitorCard({ visitor }) {
  return (
    <article className="visitor-card">
      <div className="visitor-media">
        <img
          src={visitor.image}
          alt={visitor.imageAlt || visitor.label || 'Visitor travel memory'}
          loading="lazy"
          draggable="false"
        />
      </div>
    </article>
  )
}
