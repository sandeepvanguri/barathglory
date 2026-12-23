export function Button({
  href,
  type = 'button',
  variant = 'gold',
  icon,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const classes = ['button', variant ? `button-${variant}` : '', className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children} {icon ? <span aria-hidden="true">{icon}</span> : null}
      </a>
    )
  }

  return (
    <button className={classes} type={type} disabled={disabled} {...rest}>
      {children} {icon ? <span aria-hidden="true">{icon}</span> : null}
    </button>
  )
}
