import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Camera,
  FilePlus,
  FlaskConical,
  Folder,
  History,
  Leaf,
  Loader,
  Moon,
  Plus,
  Search,
  Send,
  SquarePen,
  TriangleAlert,
  Utensils,
} from 'lucide-react'
import lunch from '../assets/lunch.jpg'
import { BubbleDots, Cuff, Document, Photo, Scale, TestTubeLevel, WaterDrop } from '../icons.jsx'
import { href, navigate } from '../router.js'
import { Menu, Row, Screen, Sheet } from '../ui.jsx'

export const Me = ({ children }) => <p className="bubble me">{children}</p>
export const Bot = ({ children }) => <p className="bubble bot">{children}</p>
const Pdf = () => (
  <p className="bubble me file">
    <Document /> Blood test.pdf
  </p>
)

const history = (
  <a className="back" href={href('03.2')} aria-label="Chat history">
    <History />
  </a>
)

export function Chat({
  title = 'Chat',
  back = history,
  tab = 'Chat',
  action,
  above,
  empty,
  attach = true,
  send = true,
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
        (back === history && (
          <a className="compose" href={href('03')} aria-label="New chat" onClick={() => setSent([])}>
            <SquarePen />
          </a>
        ))
      }
      footer={
        <>
          {above}
          <form className="composer" onSubmit={submit}>
            {attach ? (
              <a href={href('03.3')} aria-label="Attach">
                <Plus />
              </a>
            ) : (
              <button type="button" aria-label="Attach">
                <Plus />
              </button>
            )}
            <input
              type="text"
              placeholder="Message"
              aria-label="Message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            {(send || draft) && (
              <button type="submit" className="send" aria-label="Send">
                <Send />
              </button>
            )}
          </form>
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

export function NewChat() {
  return (
    <Chat
      empty={
        <section className="help">
          <BubbleDots />
          <h2>How can I help?</h2>
          <p>Ask a question, log a reading or share a report.</p>
        </section>
      }
    />
  )
}

export function Conversation() {
  return (
    <Chat>
      <Me>What was my last blood test?</Me>
      <Bot>Your latest blood test was on 18 January 2027.</Bot>
      <Row icon={TestTubeLevel} title="Blood test" sub="18 Jan 2027" to="02.1.1" className="narrow" />
      <Me>I have a newer report.</Me>
      <Bot>Tap + to attach it here.</Bot>
    </Chat>
  )
}

const CHATS = [
  ['Today', 'Latest blood test', '03.1'],
  ['Today', 'Logging last night’s sleep', '02.7.2'],
  ['Yesterday', 'Lunch nutrition', '02.4.2'],
  ['Yesterday', 'Water intake', '02.6.2'],
]

export function ChatHistory() {
  const [query, setQuery] = useState('')
  const found = CHATS.filter(([, label]) => label.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Screen
      tab="Chat"
      title="Chat history"
      back={
        <a className="back" href={href('03')} aria-label="Back">
          <ArrowLeft />
        </a>
      }
      action={
        <a className="compose" href={href('03')} aria-label="New chat">
          <SquarePen />
        </a>
      }
    >
      <div className="search round">
        <Search />
        <input
          type="text"
          placeholder="Search chats"
          aria-label="Search chats"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {['Today', 'Yesterday'].map((day) => {
        const items = found.filter((chat) => chat[0] === day)
        return (
          items.length > 0 && (
            <section key={day} className="history">
              <h2>{day}</h2>
              <Menu items={items.map(([, label, to]) => ({ icon: BubbleDots, label, to }))} />
            </section>
          )
        )
      })}
      {!found.length && <p className="none">No matching chats.</p>}
    </Screen>
  )
}

export function Attachments() {
  return (
    <Chat
      overlay={
        <Sheet title="Attach" close="03.1">
          <Menu
            items={[
              { icon: Camera, label: 'Take photo', to: '03.4?go', chevron: false },
              { icon: Photo, label: 'Choose photos', to: '03.4?go', chevron: false },
              { icon: Folder, label: 'Choose file', to: '03.4?go', chevron: false },
            ]}
          />
        </Sheet>
      }
    >
      <Me>I have a newer report.</Me>
      <Bot>Tap + to attach it here.</Bot>
    </Chat>
  )
}

export function Processing({ go }) {
  useEffect(() => {
    if (!go) return
    const timer = setTimeout(() => navigate('03.5'), 2500)
    return () => clearTimeout(timer)
  }, [go])
  return (
    <Chat>
      <Me>Add this to my records.</Me>
      <Pdf />
      <div className="bubble bot reading">
        <Loader />
        <p>
          Reading your report…
          <small>You can leave this screen.</small>
        </p>
      </div>
    </Chat>
  )
}

export function ActionCards() {
  return (
    <Chat>
      <Pdf />
      <Bot>Saved to Medical records. I also updated 3 biomarkers.</Bot>
      <Row icon={FilePlus} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" />
      <Row icon={FlaskConical} title="Biomarkers" sub="3 results updated" to="02.3.3" />
    </Chat>
  )
}

export function Clarification() {
  return (
    <Chat>
      <Pdf />
      <div className="bubble bot alert">
        <TriangleAlert />
        <p>
          I couldn’t read the test date.
          <br />
          When was the test done?
        </p>
      </div>
      <Me>21 January 2027</Me>
      <Bot>Saved to Medical records.</Bot>
      <Row icon={TestTubeLevel} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" className="narrow" />
    </Chat>
  )
}

export function RecordClarification() {
  return (
    <Chat back="02.1" tone="plain">
      <Pdf />
      <Bot>I can’t read the test date. When was this blood test done?</Bot>
      <Me>21 January 2027</Me>
      <Bot>Saved to Medical records.</Bot>
      <Row icon={TestTubeLevel} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" />
    </Chat>
  )
}

export function UpdateProfile() {
  return (
    <Chat>
      <Me>I’m allergic to pollen.</Me>
      <Bot>What symptoms do you get?</Bot>
      <Me>Sneezing and itchy eyes.</Me>
      <Bot>Added pollen to your allergies.</Bot>
      <Row icon={Leaf} title="Pollen" sub="Sneezing and itchy eyes" to="04.2" className="narrow" />
    </Chat>
  )
}

function LogChat({ back, me, bot, send, ...row }) {
  return (
    <Chat back={back} tone="plain logged" send={send}>
      <Me>{me}</Me>
      <Bot>{bot}</Bot>
      <Row {...row} />
    </Chat>
  )
}

export const LogReading = () => (
  <LogChat
    back="02.2"
    me="My blood pressure is 118/76."
    bot="Saved to Vitals."
    icon={Cuff}
    title="Blood pressure"
    sub="118/76 mmHg"
    note="21 Jan 2027"
    to="02.2.1"
  />
)

export const LogWeight = () => (
  <LogChat
    back="02.5"
    me="I weighed 68.4 kg this morning."
    bot="Saved to Weight."
    icon={Scale}
    title="Weight"
    sub="68.4 kg"
    note="21 Jan 2027"
    to="02.5"
  />
)

export const LogWater = () => (
  <LogChat
    back="02.6"
    me="I drank 250 mL of water."
    bot="Logged 250 mL."
    icon={WaterDrop}
    title="Water"
    sub="1.5 L today"
    note="21 Jan 2027"
    to="02.6"
  />
)

export const LogSleep = () => (
  <LogChat
    back="02.7"
    me="I slept from 10:30 pm to 6 am."
    bot="Logged 7h 30m of sleep."
    icon={Moon}
    title="Sleep"
    sub="7h 30m"
    note="21 Jan 2027"
    to="02.7"
  />
)

export const LogMeal = () => (
  <LogChat
    back="02.4"
    send={false}
    me="I had 2 rotis, a bowl of dal and half a bowl of paneer curry for lunch."
    bot="Logged lunch in Nutrition."
    icon={Utensils}
    title="Lunch"
    sub="Estimated 600 kcal"
    note="25 g protein · 80 g carbs · 20 g fat"
    to="02.4.1"
  />
)

export function LogMealPhoto() {
  return (
    <Chat back="02.4" tone="soft" send={false} dense>
      <img className="photo" src={lunch} alt="A steel plate with rotis, dal and paneer curry" />
      <Me>Lunch</Me>
      <Bot>I see roti, dal and paneer curry. How many rotis did you have?</Bot>
      <Me>Two.</Me>
      <Bot>Logged lunch in Nutrition.</Bot>
      <Row icon={Utensils} title="Lunch" sub="Estimated 600 kcal" to="02.4.1" />
    </Chat>
  )
}
