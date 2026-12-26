import { href } from '../router.js'

export function IconButton({ to, label, icon: Icon, ...props }) {
  const Tag = to ? 'a' : 'button'
  return (
    <Tag {...(to ? { href: href(to) } : { type: 'button' })} aria-label={label} {...props}>
      <Icon />
    </Tag>
  )
}
