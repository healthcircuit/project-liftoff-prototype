export function Stats({ items, className = '' }) {
  return (
    <dl className={`stats ${className}`}>
      {items.map(([label, value, Icon]) => (
        <div key={label}>
          {Icon && <Icon />}
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
