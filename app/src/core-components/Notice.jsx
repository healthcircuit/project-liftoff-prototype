export function Notice({ icon: Icon, title, text, tone = '', children }) {
  return (
    <section className={`notice ${tone}`}>
      <span className="disc">
        <Icon />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </section>
  )
}
