export function Card({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`card ${className}`}>{children}</Tag>
}
