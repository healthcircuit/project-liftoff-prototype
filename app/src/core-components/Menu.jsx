import { ChevronRight } from 'lucide-react'
import { href } from '../router.js'

// "title" puts a heading above the list. "framed" draws it as one card.
export function Menu({ items, onSelect, title, framed }) {
  const list = (
    <ul className="menu">
      {items.map(({ icon: Icon, label, sub, to, danger, chevron = true }) => (
        <li key={label}>
          <a href={href(to)} className={danger ? 'danger' : undefined} onClick={onSelect}>
            <Icon />
            <span>
              <b>{label}</b>
              {sub && <small>{sub}</small>}
            </span>
            {chevron && <ChevronRight className="chevron" />}
          </a>
        </li>
      ))}
    </ul>
  )
  if (title) {
    return (
      <section className="history">
        <h2>{title}</h2>
        {list}
      </section>
    )
  }
  return framed ? <div className="settings">{list}</div> : list
}
