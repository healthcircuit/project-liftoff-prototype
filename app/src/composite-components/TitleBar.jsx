import { ChevronLeft } from 'lucide-react'
import { IconButton } from '../core-components/index.js'

// "back" is a route, or a button of its own.
export function TitleBar({ title, back, action }) {
  return (
    <div className="title">
      {typeof back === 'string' ? <IconButton to={back} label="Back" icon={ChevronLeft} className="back" /> : back}
      <h1>{title}</h1>
      {action}
    </div>
  )
}
