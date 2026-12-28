import { useState } from 'react'
import { TabBar } from '../core-components/index.js'
import { Header } from './Header.jsx'
import { Notifications } from './Notifications.jsx'
import { TitleBar } from './TitleBar.jsx'

// Screens with tabs are signed in, so only they show the bell.
export function Screen({ tab, notifications = false, back, title, action, footer, overlay, dense, children }) {
  const [showNotifications, setShowNotifications] = useState(notifications)
  return (
    <main className={`screen glass lavender${dense ? ' dense' : ''}`}>
      <div className="page" inert={Boolean(overlay) || showNotifications}>
        <Header onBell={tab && (() => setShowNotifications(true))} />
        <div className="body">
          {title && <TitleBar title={title} back={back} action={action} />}
          {children}
        </div>
        {footer && <div className="footer">{footer}</div>}
        {tab && <TabBar current={tab} />}
      </div>
      {overlay}
      {showNotifications && <Notifications onClose={() => setShowNotifications(false)} />}
    </main>
  )
}
