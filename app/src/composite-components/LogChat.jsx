import { Bot, Me } from '../core-components/index.js'
import { ChatScreen } from './ChatScreen.jsx'
import { Row } from './Row.jsx'

export function LogChat({ back, me, bot, send, ...row }) {
  return (
    <ChatScreen back={back} tone="plain logged" send={send}>
      <Me>{me}</Me>
      <Bot>{bot}</Bot>
      <Row {...row} />
    </ChatScreen>
  )
}
