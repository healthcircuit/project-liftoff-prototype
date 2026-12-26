import { ChartNoAxesColumn } from 'lucide-react'
import { href } from '../router.js'

export function TrendsLink({ to }) {
  return (
    <a className="trends" href={href(to)}>
      <ChartNoAxesColumn /> Trends
    </a>
  )
}
