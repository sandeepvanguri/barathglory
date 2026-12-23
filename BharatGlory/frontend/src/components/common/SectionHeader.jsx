export function SectionHeader({ id, kicker, light = false, children }) {
  return (
    <div>
      {kicker ? <p className={light ? 'kicker light' : 'kicker'}>{kicker}</p> : null}
      <h2 id={id}>{children}</h2>
    </div>
  )
}
