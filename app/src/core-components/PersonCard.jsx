import { href } from '../router.js'
import { MoreLink } from './MoreLink.jsx'

export function PersonCard({ initials, name, to }) {
  return (
    <a className="card person" href={href(to)}>
      <span>{initials}</span>
      <div>
        <h2>{name}</h2>
        <MoreLink>Edit profile</MoreLink>
      </div>
    </a>
  )
}
