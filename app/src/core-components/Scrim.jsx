import { href } from '../router.js'

export function Scrim({ to, onClick }) {
  if (to) return <a className="scrim" href={href(to)} aria-label="Close" tabIndex={-1} />
  return <div className="scrim" onClick={onClick} />
}
