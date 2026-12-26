export function InfoList({ items }) {
  return (
    <ul className="consent">
      {items.map(([Icon, title, text]) => (
        <li key={title}>
          <Icon />
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
