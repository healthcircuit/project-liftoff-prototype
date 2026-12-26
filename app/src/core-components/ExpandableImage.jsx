import { Maximize } from 'lucide-react'
import { href } from '../router.js'

export function ExpandableImage({ src, alt, to, label }) {
  return (
    <a href={href(to)} aria-label={label}>
      <span>
        <img src={src} alt={alt} />
      </span>
      <Maximize />
    </a>
  )
}
