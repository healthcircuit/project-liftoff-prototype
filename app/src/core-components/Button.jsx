import { href } from '../router.js'

export function Button({ to, icon: Icon, kind = 'primary', children, ...props }) {
  const Tag = to ? 'a' : 'button'
  return (
    <Tag className={`btn ${kind}`} {...(to ? { href: href(to) } : { type: 'button' })} {...props}>
      {Icon && <Icon />}
      {children}
    </Tag>
  )
}
