import { X } from 'lucide-react'
import { IconButton, Menu, Scrim } from '../core-components/index.js'
import { Bubble, Document, Drop } from '../icons.jsx'
import { useEscape } from '../useEscape.js'

export function Notifications({ onClose }) {
  useEscape(onClose)
  return (
    <div className="overlay below-bar">
      <Scrim onClick={onClose} />
      <section className="popover" role="dialog" aria-modal="true" aria-label="Notifications">
        <div className="sheet-head">
          <h2>Notifications</h2>
          <IconButton label="Close" icon={X} onClick={onClose} />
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
