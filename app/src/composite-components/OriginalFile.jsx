import { Card, Facts, SectionTitle } from '../core-components/index.js'
import { Document } from '../icons.jsx'
import { Row } from './Row.jsx'

export function OriginalFile({ heading, dateLabel, date, name }) {
  return (
    <>
      <SectionTitle>{heading}</SectionTitle>
      <Card className="details">
        <Facts items={[[dateLabel, date]]} />
        <Row icon={Document} title={name} link="View PDF" />
      </Card>
    </>
  )
}
