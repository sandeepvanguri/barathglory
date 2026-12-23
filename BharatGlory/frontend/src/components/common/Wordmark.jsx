export function Wordmark({ href = '#top', brand }) {
  return (
    <a className="wordmark" href={href} aria-label={brand.ariaLabel}>
      <span className="mark" aria-hidden="true">
        {brand.mark}
      </span>
      <span>
        {brand.line1}
        <br />
        {brand.line2}
      </span>
    </a>
  )
}
