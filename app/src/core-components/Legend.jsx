export function Legend({ name, color }) {
  return (
    <span className="legend" style={{ '--key': color }}>
      {name}
    </span>
  )
}
