import { ChevronRight } from 'lucide-react'
import { href } from '../router.js'

// Leave out "to" inside a card that is already a link.
export function MoreLink({ to, children }) {
  const Tag = to ? 'a' : 'span'
  return (
    <Tag className="review" href={to && href(to)}>
      {children} <ChevronRight />
    </Tag>
  )
}
