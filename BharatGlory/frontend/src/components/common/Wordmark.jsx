export function Wordmark({ href = '#home', brand }) {
  return (
    <a className="wordmark" href={href} aria-label={brand.ariaLabel}>
      <span className="wordmark-mark" aria-hidden="true">
        {brand.mark}
      </span>
      <span className="wordmark-text">
        <span className="wordmark-title">{brand.name}</span>
        <span className="wordmark-sub">{brand.subline}</span>
      </span>
    </a>
  )
}
