import { SectionTitle } from '../core-components/index.js'
import { Document } from '../icons.jsx'
import { Row } from './Row.jsx'

export function Source({ title, date, to, muted }) {
  return (
    <>
      <SectionTitle muted={muted}>Source</SectionTitle>
      <Row icon={Document} title={title} sub={date} link="View" to={to} />
    </>
  )
}
