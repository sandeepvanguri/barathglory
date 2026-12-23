import { Button } from './Button.jsx'

export function PackageCard({ pkg, onBook }) {
  const isFeatured = pkg.variant === 'featured'

  return (
    <article className="package-card">
      <div className="package-media">
        <img src={pkg.image} alt={pkg.imageAlt} loading="lazy" />
        <span className="package-plan-badge">{pkg.label}</span>
      </div>

      <div className="package-body">
        <span className="package-plan-label">{pkg.label}</span>
        <h3 className="package-card-title">{pkg.duration}</h3>

        <div className="package-foot">
          <Button
            href="#contact"
            variant={isFeatured ? 'gold' : 'navy'}
            onClick={(event) => onBook?.(`${pkg.label} — ${pkg.duration}`, event)}
          >
            {pkg.ctaLabel} ↗
          </Button>
        </div>
      </div>
    </article>
  )
}
