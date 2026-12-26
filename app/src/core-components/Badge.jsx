export function Badge({ kind = '', children }) {
  return <span className={`badge ${kind}`}>{children}</span>
}
