import { DayStrip, TrendsLink } from '../core-components/index.js'
import { Screen } from './Screen.jsx'

export function TrackerScreen({ title, days, trends, footer, overlay, children }) {
  return (
    <Screen
      dense
      tab="Health"
      back="02"
      title={title}
      footer={footer}
      overlay={overlay}
      action={<TrendsLink to={trends} />}
    >
      <DayStrip days={days} />
      {children}
    </Screen>
  )
}
