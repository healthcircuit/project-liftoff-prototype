import { useEffect, useRef, useState } from 'react'
import {
  Camera,
  Folder,
  FolderPlus,
  Images,
  LoaderCircle,
  Maximize,
  Pill,
  Search,
  TriangleAlert,
  Upload,
  X,
} from 'lucide-react'
import xray from '../assets/wrist-xray.jpg'
import { Copies, Document, Photo, TestTubeLevel } from '../icons.jsx'
import { href, navigate } from '../router.js'
import { Badge, Button, Facts, Menu, Notice, Row, Screen, Sheet } from '../ui.jsx'

const RECORDS = [
  { icon: TestTubeLevel, title: 'Blood test', sub: '18 Jan 2027', to: '02.1.1' },
  { icon: Pill, title: 'Prescription', sub: '12 Jan 2027', to: '02.1.2' },
  { icon: Photo, title: 'X-ray', sub: '5 Jan 2027', to: '02.1.3' },
]
const NEW_RECORD = { icon: TestTubeLevel, title: 'Blood test', sub: '21 Jan 2027', to: '02.3.3' }

const upload = (
  <Button to="02.1.4" icon={Upload}>
    Upload record
  </Button>
)

export function Records({ added, search = '', banner, sheet, processing, go }) {
  const [query, setQuery] = useState(search)

  useEffect(() => {
    if (!processing || !go) return
    const timer = setTimeout(() => navigate('02.1.4.2'), 2500)
    return () => clearTimeout(timer)
  }, [processing, go])

  const records = added || search ? [NEW_RECORD, ...RECORDS] : RECORDS
  const found = records.filter(({ title, sub }) => `${title} ${sub}`.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <Screen
      tab="Health"
      back="02"
      title="Medical records"
      footer={upload}
      overlay={
        sheet && (
          <Sheet title="Upload record" close="02.1">
            <Menu
              items={[
                { icon: Camera, label: 'Take photo', to: '02.1.4.1?go', chevron: false },
                { icon: Images, label: 'Choose photos', to: '02.1.4.1?go', chevron: false },
                { icon: Folder, label: 'Choose file', to: '02.1.4.1?go', chevron: false },
              ]}
            />
          </Sheet>
        )
      }
    >
      <div className="search">
        <Search />
        <input
          type="text"
          placeholder="Search records"
          aria-label="Search records"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>
            <X />
          </button>
        )}
      </div>
      <div className={added ? 'stack tight' : 'stack'}>
        {found.map((record) => {
          const fresh = added && record === NEW_RECORD
          return (
            <Row
              key={record.sub}
              {...record}
              badge={fresh && <Badge kind="new">New</Badge>}
              className={fresh ? 'fresh' : ''}
            />
          )
        })}
        {!found.length && <p className="none">No matching records.</p>}
        {processing && (
          <Row
            icon={LoaderCircle}
            title="Reading your record…"
            sub="You can leave this screen."
            chevron={false}
            className="banner spinning"
          />
        )}
        {banner}
      </div>
    </Screen>
  )
}

export const unreadable = (
  <Row
    icon={TriangleAlert}
    title="Couldn’t read this photo"
    sub="Try a clearer photo."
    link="Retake"
    to="02.1.4"
    className="banner warn"
  />
)

export const duplicate = (
  <Row
    icon={Copies}
    title="Already saved"
    sub="Blood test · 18 Jan 2027"
    link="View"
    to="02.1.1"
    className="banner"
  />
)

export function RecordsEmpty() {
  return (
    <Screen tab="Health" back="02" title="Medical records" footer={upload}>
      <Notice icon={FolderPlus} title="No records yet" text="Upload your first report or prescription." />
    </Screen>
  )
}

function Original({ heading, dateLabel, date, name }) {
  return (
    <>
      <h2 className="section">{heading}</h2>
      <div className="card details">
        <Facts items={[[dateLabel, date]]} />
        <Row icon={Document} title={name} link="View PDF" />
      </div>
    </>
  )
}

export function BloodTest() {
  return (
    <Screen tab="Health" back="02.1" title="Blood test">
      <Facts
        className="card results"
        items={[
          ['HbA1c', '6.8%'],
          ['Total cholesterol', '176 mg/dL'],
          ['Haemoglobin', '13.5 g/dL'],
        ]}
      />
      <Original heading="Report details" dateLabel="Report date" date="18 Jan 2027" name="Original report" />
    </Screen>
  )
}

export function Prescription() {
  return (
    <Screen tab="Health" back="02.1" title="Prescription">
      <div className="card lines">
        <Row title="Medicine A" sub="After breakfast · 5 days" value="1 tablet" chevron={false} />
        <Row title="Medicine B" sub="After dinner · 7 days" value="1 capsule" chevron={false} />
      </div>
      <Original heading="Prescription details" dateLabel="Date" date="12 Jan 2027" name="Original prescription" />
    </Screen>
  )
}

export function XRay() {
  return (
    <Screen tab="Health" back="02.1" title="X-ray">
      <div className="card xray">
        <a href={href('02.1.3.1')} aria-label="Expand X-ray">
          <span>
            <img src={xray} alt="X-ray of a right wrist" />
          </span>
          <Maximize />
        </a>
        <h2>Right wrist</h2>
        <small>Radiologist’s findings</small>
        <p>No acute fracture or dislocation.</p>
      </div>
      <Original heading="Report details" dateLabel="Report date" date="5 Jan 2027" name="Original report" />
    </Screen>
  )
}

const clamp = (value, low, high) => Math.min(high, Math.max(low, value))

export function XRayExpanded() {
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 })
  const pointers = useRef(new Map())
  const frame = useRef(null)

  const update = (change) =>
    setView((old) => {
      const next = change(old)
      const scale = clamp(next.scale, 1, 5)
      const { clientWidth, clientHeight } = frame.current
      const limitX = (clientWidth * (scale - 1)) / 2
      const limitY = (clientHeight * (scale - 1)) / 2
      return { scale, x: clamp(next.x, -limitX, limitX), y: clamp(next.y, -limitY, limitY) }
    })

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, [event.clientX, event.clientY])
  }

  const onPointerMove = (event) => {
    const before = pointers.current.get(event.pointerId)
    if (!before) return
    const now = [event.clientX, event.clientY]
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1]
    pointers.current.set(event.pointerId, now)
    if (other) {
      const gap = (point) => Math.hypot(point[0] - other[0], point[1] - other[1])
      const ratio = gap(now) / Math.max(gap(before), 1)
      update((old) => ({ ...old, scale: old.scale * ratio }))
    } else {
      update((old) => ({ ...old, x: old.x + now[0] - before[0], y: old.y + now[1] - before[1] }))
    }
  }

  const onPointerEnd = (event) => pointers.current.delete(event.pointerId)

  return (
    <main className="screen viewer">
      <header>
        <div>
          <h1>Right wrist</h1>
          <p>5 Jan 2027</p>
        </div>
        <a href={href('02.1.3')} aria-label="Close">
          <X />
        </a>
      </header>
      <div
        className="viewport"
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onWheel={(event) => update((old) => ({ ...old, scale: old.scale * Math.exp(-event.deltaY / 500) }))}
      >
        <img
          src={xray}
          alt="X-ray of a right wrist"
          draggable="false"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        />
      </div>
      <p>Pinch to zoom · Drag to pan</p>
    </main>
  )
}
