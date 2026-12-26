export function DateHeading({ title, date }) {
  return (
    <div className="today">
      <h1>{title}</h1>
      <span>{date}</span>
    </div>
  )
}
