import { X } from 'lucide-react'
import { IconButton, Scrim } from '../core-components/index.js'
import { navigate } from '../router.js'
import { useEscape } from '../useEscape.js'

export function Sheet({ title, close, centered, plain, children }) {
  useEscape(() => navigate(close))
  return (
    <div className="overlay">
      <Scrim to={close} />
      <section className={centered ? 'sheet centered' : 'sheet'} role="dialog" aria-modal="true" aria-label={title}>
        <span className="grip" />
        <div className="sheet-head">
          <h2>{title}</h2>
          {!plain && <IconButton to={close} label="Close" icon={X} />}
        </div>
        {children}
      </section>
    </div>
  )
}
