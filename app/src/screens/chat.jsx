import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Camera,
  FilePlus,
  FlaskConical,
  Folder,
  Leaf,
  Loader,
  Moon,
  SquarePen,
  TriangleAlert,
  Utensils,
} from 'lucide-react'
import lunch from '../assets/lunch.jpg'
import { ChatScreen, LogChat, Row, Screen, SearchBox, Sheet } from '../composite-components/index.js'
import {
  Bot,
  FileMessage,
  HelpCard,
  IconButton,
  Me,
  Menu,
  MoreLink,
  Picture,
  StatusMessage,
  Text,
} from '../core-components/index.js'
import { BubbleDots, Cuff, Document, Photo, Scale, TestTubeLevel, WaterDrop } from '../icons.jsx'
import { navigate } from '../router.js'

export function NewChat() {
  return (
    <ChatScreen
      empty={
        <HelpCard
          icon={BubbleDots}
          title="How can I help?"
          text="Ask a question, log a reading or share a report."
        />
      }
    />
  )
}

const latestReport = (
  <>
    <Text kind="day">Today</Text>
    <Me>Show me my latest blood test.</Me>
    <Bot>
      Here’s your latest report.
      <Row
        icon={Document}
        title="Blood test"
        sub="18 Jan 2027"
        note={<MoreLink>View report</MoreLink>}
        to="02.1.1"
        chevron={false}
      />
    </Bot>
    <Me>Anything left to review?</Me>
    <Bot>
      You have 3 results to confirm.
      <MoreLink to="02.3.3">Review results</MoreLink>
    </Bot>
  </>
)

export function Conversation() {
  return <ChatScreen>{latestReport}</ChatScreen>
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
      back={<IconButton to="03.1" label="Back" icon={ArrowLeft} className="back" />}
      action={<IconButton to="03" label="New chat" icon={SquarePen} className="compose" />}
    >
      <SearchBox round label="Search chats" value={query} onChange={setQuery} />
      {['Today', 'Yesterday'].map((day) => {
        const items = found.filter((chat) => chat[0] === day)
        return (
          items.length > 0 && (
            <Menu key={day} title={day} items={items.map(([, label, to]) => ({ icon: BubbleDots, label, to }))} />
          )
        )
      })}
      {!found.length && <Text kind="none">No matching chats.</Text>}
    </Screen>
  )
}

export function Attachments() {
  return (
    <ChatScreen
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
      {latestReport}
    </ChatScreen>
  )
}

export function Processing({ go }) {
  useEffect(() => {
    if (!go) return
    const timer = setTimeout(() => navigate('03.5'), 2500)
    return () => clearTimeout(timer)
  }, [go])
  return (
    <ChatScreen>
      <Me>Add this to my records.</Me>
      <FileMessage name="Blood test.pdf" />
      <StatusMessage icon={Loader} tone="reading">
        Reading your report…
        <small>You can leave this screen.</small>
      </StatusMessage>
    </ChatScreen>
  )
}

export function ActionCards() {
  return (
    <ChatScreen>
      <FileMessage name="Blood test.pdf" />
      <Bot>Saved to Medical records. I also updated 3 biomarkers.</Bot>
      <Row icon={FilePlus} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" />
      <Row icon={FlaskConical} title="Biomarkers" sub="3 results updated" to="02.3.3" />
    </ChatScreen>
  )
}

export function Clarification() {
  return (
    <ChatScreen>
      <FileMessage name="Blood test.pdf" />
      <StatusMessage icon={TriangleAlert} tone="alert">
        I couldn’t read the test date.
        <br />
        When was the test done?
      </StatusMessage>
      <Me>21 January 2027</Me>
      <Bot>Saved to Medical records.</Bot>
      <Row icon={TestTubeLevel} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" className="narrow" />
    </ChatScreen>
  )
}

export function RecordClarification() {
  return (
    <ChatScreen back="02.1" tone="plain">
      <FileMessage name="Blood test.pdf" />
      <Bot>I can’t read the test date. When was this blood test done?</Bot>
      <Me>21 January 2027</Me>
      <Bot>Saved to Medical records.</Bot>
      <Row icon={TestTubeLevel} title="Blood test" sub="21 Jan 2027" to="02.1.4.2" />
    </ChatScreen>
  )
}

export function UpdateProfile() {
  return (
    <ChatScreen>
      <Me>I’m allergic to pollen.</Me>
      <Bot>What symptoms do you get?</Bot>
      <Me>Sneezing and itchy eyes.</Me>
      <Bot>Added pollen to your allergies.</Bot>
      <Row icon={Leaf} title="Pollen" sub="Sneezing and itchy eyes" to="04.2" className="narrow" />
    </ChatScreen>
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
    <ChatScreen back="02.4" tone="soft" dense>
      <Picture src={lunch} alt="A steel plate with rotis, dal and paneer curry" />
      <Me>Lunch</Me>
      <Bot>I see roti, dal and paneer curry. How many rotis did you have?</Bot>
      <Me>Two.</Me>
      <Bot>Logged lunch in Nutrition.</Bot>
      <Row icon={Utensils} title="Lunch" sub="Estimated 600 kcal" to="02.4.1" />
    </ChatScreen>
  )
}
