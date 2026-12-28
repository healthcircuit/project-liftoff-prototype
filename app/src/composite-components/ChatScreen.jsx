import { useEffect, useRef, useState } from 'react'
import { Clock, SquarePen } from 'lucide-react'
import { IconButton, Me } from '../core-components/index.js'
import { Composer } from './Composer.jsx'
import { Screen } from './Screen.jsx'

// Chats opened from another page pass "back". The others show the history and new chat buttons.
export function ChatScreen({
  title = 'Chat',
  back,
  tab = 'Chat',
  action,
  above,
  empty,
  attach = true,
  tone = '',
  overlay,
  dense,
  children,
}) {
  const [sent, setSent] = useState([])
  const [draft, setDraft] = useState('')
  const end = useRef(null)

  useEffect(() => {
    if (sent.length) end.current.scrollIntoView({ block: 'end' })
  }, [sent])

  const submit = (event) => {
    event.preventDefault()
    if (!draft.trim()) return
    setSent([...sent, draft.trim()])
    setDraft('')
  }

  return (
    <Screen
      tab={tab}
      title={title}
      back={back}
      overlay={overlay}
      dense={dense}
      action={
        action ??
        (back === undefined && (
          <span className="actions">
            <IconButton to="03.2" label="Chat history" icon={Clock} className="compose" />
            <IconButton to="03" label="New chat" icon={SquarePen} className="compose" onClick={() => setSent([])} />
          </span>
        ))
      }
      footer={
        <>
          {above}
          <Composer
            value={draft}
            onChange={setDraft}
            onSubmit={submit}
            attachTo={attach ? '03.3' : undefined}
          />
        </>
      }
    >
      <div className={`messages ${tone}`}>
        {empty && !sent.length ? empty : children}
        {sent.map((text, i) => (
          <Me key={i}>{text}</Me>
        ))}
        <span ref={end} />
      </div>
    </Screen>
  )
}
