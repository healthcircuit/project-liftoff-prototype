export function SectionTitle({ muted, children }) {
  return <h2 className={muted ? 'section muted' : 'section'}>{children}</h2>
}
