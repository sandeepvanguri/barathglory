export function FormField({
  id,
  label,
  type = 'text',
  error,
  children,
  ...inputProps
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children ? (
        children
      ) : (
        <input
          id={id}
          type={type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
        />
      )}
      {error ? (
        <span className="field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  )
}
