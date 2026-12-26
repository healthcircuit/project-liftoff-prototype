import { href } from '../router.js'

export function Tile({ icon: Icon, title, value, sub, to }) {
  return (
    <a className="tile" href={href(to)}>
      <Icon />
      <span>
        <b>{title}</b>
        <strong>{value}</strong>
        {sub && <small>{sub}</small>}
      </span>
    </a>
  )
}
