export function TextBlock({ kind, heading: Heading = 'h2', title, text, children }) {
  return (
    <div className={kind}>
      <Heading>{title}</Heading>
      <p>{text}</p>
      {children}
    </div>
  )
}
