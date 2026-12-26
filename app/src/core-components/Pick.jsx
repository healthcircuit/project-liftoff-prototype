import { href } from '../router.js'

export function Pick({ icon: Icon, label, to, onClick }) {
  return (
    <a className="pick" href={href(to)} onClick={onClick}>
      {Icon && <Icon />}
      <span>{label}</span>
    </a>
  )
}
