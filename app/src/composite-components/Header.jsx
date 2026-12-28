import { IconButton, Logo } from '../core-components/index.js'
import { HeartBell } from '../icons.jsx'

export function Header({ onBell }) {
  return (
    <header className="brand">
      <Logo />
      <span>Health Circuit</span>
      {onBell && <IconButton label="Notifications" icon={HeartBell} onClick={onBell} />}
    </header>
  )
}
