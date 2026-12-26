export function PersonCard({ initials, name, detail }) {
  return (
    <div className="person">
      <span>{initials}</span>
      <div>
        <h1>{name}</h1>
        <p>{detail}</p>
      </div>
    </div>
  )
}
