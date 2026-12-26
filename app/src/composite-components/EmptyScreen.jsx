import { Notice } from '../core-components/index.js'
import { Screen } from './Screen.jsx'

export function EmptyScreen({ title, footer, icon, heading, text }) {
  return (
    <Screen tab="Health" back="02" title={title} footer={footer}>
      <Notice icon={icon} title={heading} text={text} />
    </Screen>
  )
}
