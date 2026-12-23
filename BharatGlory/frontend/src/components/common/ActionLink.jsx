export function ActionLink({
  href,
  icon = '↗',
  light = false,
  className = '',
  onClick,
  children,
}) {
  const classes = ['text-link', light ? 'light-link' : '', className].filter(Boolean).join(' ')
  return (
    <a className={classes} href={href} onClick={onClick}>
      {children} {icon ? <span aria-hidden="true">{icon}</span> : null}
    </a>
  )
}
