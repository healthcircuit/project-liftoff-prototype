export function HelpCard({ icon: Icon, title, text }) {
  return (
    <section className="help">
      <Icon />
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  )
}
