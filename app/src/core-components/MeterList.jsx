export function MeterList({ items }) {
  return (
    <dl className="facts recent macro-bars">
      {items.map(([name, value, share, color]) => (
        <div key={name}>
          <dt>{name}</dt>
          <span className="meter">
            <span style={{ width: `${share}%`, background: color }} />
          </span>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
