import { useEffect, useState } from 'react'
import { Bell, ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { Bubble, Document, Drop, HomeTab, Person } from './icons.jsx'
import { href, navigate } from './router.js'
import './ui.css'

const TABS = [
  ['Home', HomeTab, '01.1'],
  ['Health', Heart, '02'],
  ['Chat', Bubble, '03'],
  ['Profile', Person, '04'],
]

function Header({ onBell }) {
  return (
    <header className="brand">
      <div className="logo" aria-hidden="true" />
      <span>Health Circuit</span>
      {onBell && (
        <button type="button" aria-label="Notifications" onClick={onBell}>
          <Bell />
        </button>
      )}
    </header>
  )
}

function Tabs({ current }) {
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

// Screens with tabs are signed in, so only they show the bell.
export function Screen({ tab, notifications = false, back, title, action, footer, overlay, dense, children }) {
  const [showNotifications, setShowNotifications] = useState(notifications)
  return (
    <main className={`screen glass${dense ? ' dense' : ''}`}>
      <div className="page" inert={Boolean(overlay) || showNotifications}>
        <Header onBell={tab && (() => setShowNotifications(true))} />
        <div className="body">
          {title && (
            <div className="title">
              {typeof back === 'string' ? (
                <a href={href(back)} aria-label="Back" className="back">
                  <ChevronLeft />
                </a>
              ) : (
                back
              )}
              <h1>{title}</h1>
              {action}
            </div>
          )}
          {children}
        </div>
        {footer && <div className="footer">{footer}</div>}
        {tab && <Tabs current={tab} />}
      </div>
      {overlay}
      {showNotifications && <Notifications onClose={() => setShowNotifications(false)} />}
    </main>
  )
}

function useEscape(onEscape) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onEscape()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
}

function Notifications({ onClose }) {
  useEscape(onClose)
  return (
    <div className="overlay below-bar">
      <div className="scrim" onClick={onClose} />
      <section className="popover" role="dialog" aria-modal="true" aria-label="Notifications">
        <div className="sheet-head">
          <h2>Notifications</h2>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </div>
        <Menu
          onSelect={onClose}
          items={[
            { icon: Document, label: 'Blood test report ready', sub: '5 min ago', to: '02.3.3' },
            { icon: Bubble, label: 'New reply in Chat', sub: '20 min ago', to: '03.1' },
            { icon: Drop, label: 'Time to log water', sub: 'Yesterday', to: '02.6' },
          ]}
        />
      </section>
    </div>
  )
}

export function Button({ to, icon: Icon, kind = 'primary', children, ...props }) {
  const Tag = to ? 'a' : 'button'
  return (
    <Tag className={`btn ${kind}`} {...(to ? { href: href(to) } : { type: 'button' })} {...props}>
      {Icon && <Icon />}
      {children}
    </Tag>
  )
}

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

export function Badge({ kind = '', children }) {
  return <span className={`badge ${kind}`}>{children}</span>
}

export function Facts({ items, className = '' }) {
  return (
    <dl className={`facts ${className}`}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Stats({ items, className = '' }) {
  return (
    <dl className={`stats ${className}`}>
      {items.map(([label, value, Icon]) => (
        <div key={label}>
          {Icon && <Icon />}
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Notice({ icon: Icon, title, text, tone = '', children }) {
  return (
    <section className={`notice ${tone}`}>
      <span className="disc">
        <Icon />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </section>
  )
}

export function Sheet({ title, close, centered, plain, children }) {
  useEscape(() => navigate(close))
  return (
    <div className="overlay">
      <a className="scrim" href={href(close)} aria-label="Close" tabIndex={-1} />
      <section className={centered ? 'sheet centered' : 'sheet'} role="dialog" aria-modal="true" aria-label={title}>
        <span className="grip" />
        <div className="sheet-head">
          <h2>{title}</h2>
          {!plain && (
            <a href={href(close)} aria-label="Close">
              <X />
            </a>
          )}
        </div>
        {children}
      </section>
    </div>
  )
}

export function Menu({ items, onSelect }) {
  return (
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
}
