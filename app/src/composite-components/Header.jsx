import { Bell } from 'lucide-react'
import { IconButton, Logo } from '../core-components/index.js'

export function Header({ onBell }) {
  return (
    <header className="brand">
      <Logo />
      <span>Health Circuit</span>
      {onBell && <IconButton label="Notifications" icon={Bell} onClick={onBell} />}
    </header>
  )
}
