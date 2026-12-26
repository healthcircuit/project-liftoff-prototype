import { href } from '../router.js'

export function PersonCard({ initials, name, detail, to, label }) {
  return (
    <a className="person" href={href(to)} aria-label={label}>
      <span>{initials}</span>
      <div>
        <h1>{name}</h1>
        <p>{detail}</p>
      </div>
    </a>
  )
}
