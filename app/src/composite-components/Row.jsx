import { ChevronRight } from 'lucide-react'
import { Button } from '../core-components/index.js'
import { href } from '../router.js'

export function Row({ icon: Icon, title, sub, note, badge, value, unit, to, link, chevron = true, className = '' }) {
  const Tag = to && !link ? 'a' : 'div'
  return (
    <Tag className={`row ${className}`} href={Tag === 'a' ? href(to) : undefined}>
      {Icon && <Icon className="row-icon" />}
      <span className="row-text">
        <span className="row-title">
          {title}
          {badge}
        </span>
        {sub && <span className="row-sub">{sub}</span>}
        {note && <span className="row-note">{note}</span>}
      </span>
      {value && (
        <span className="row-value">
          <b>{value}</b>
          {unit && <small>{unit}</small>}
        </span>
      )}
      {link ? (
        <Button kind="text" to={to}>
          {link}
        </Button>
      ) : (
        chevron && <ChevronRight className="chevron" />
      )}
    </Tag>
  )
}
