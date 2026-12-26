import { Pick } from '../core-components/index.js'

export function Picks({ items }) {
  return (
    <div className="picks">
      {items.map((item) => (
        <Pick key={item.label} {...item} />
      ))}
    </div>
  )
}
