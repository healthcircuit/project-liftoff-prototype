import { Heart } from 'lucide-react'
import { Bubble, HomeTab, Person } from '../icons.jsx'
import { href } from '../router.js'

const TABS = [
  ['Home', HomeTab, '01.1'],
  ['Health', Heart, '02'],
  ['Chat', Bubble, '03.1'],
  ['Profile', Person, '04'],
]

export function TabBar({ current }) {
  return (
    <nav className="tabs" aria-label="Main">
      {TABS.map(([label, Icon, to]) => (
        <a key={label} href={href(to)} aria-current={label === current ? 'page' : undefined}>
          <Icon />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
