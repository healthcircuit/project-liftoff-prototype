import { useEffect, useState } from 'react'
import {
  Camera,
  Folder,
  FolderPlus,
  Images,
  LoaderCircle,
  Pill,
  TriangleAlert,
  Upload,
} from 'lucide-react'
import xray from '../assets/wrist-xray.jpg'
import {
  EmptyScreen,
  ImageViewer,
  OriginalFile,
  Row,
  ScanCard,
  Screen,
  SearchBox,
  Sheet,
} from '../composite-components/index.js'
import { Badge, Button, Card, Facts, Menu, Stack, Text } from '../core-components/index.js'
import { Copies, Photo, TestTubeLevel } from '../icons.jsx'
import { navigate } from '../router.js'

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
      <SearchBox label="Search records" value={query} onChange={setQuery} clearable />
      <Stack className={added ? 'tight' : ''}>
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
        {!found.length && <Text kind="none">No matching records.</Text>}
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
      </Stack>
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

export const RecordsEmpty = () => (
  <EmptyScreen
    title="Medical records"
    footer={upload}
    icon={FolderPlus}
    heading="No records yet"
    text="Upload your first report or prescription."
  />
)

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
      <OriginalFile heading="Report details" dateLabel="Report date" date="18 Jan 2027" name="Original report" />
    </Screen>
  )
}

export function Prescription() {
  return (
    <Screen tab="Health" back="02.1" title="Prescription">
      <Card className="lines">
        <Row title="Medicine A" sub="After breakfast · 5 days" value="1 tablet" chevron={false} />
        <Row title="Medicine B" sub="After dinner · 7 days" value="1 capsule" chevron={false} />
      </Card>
      <OriginalFile heading="Prescription details" dateLabel="Date" date="12 Jan 2027" name="Original prescription" />
    </Screen>
  )
}

export function XRay() {
  return (
    <Screen tab="Health" back="02.1" title="X-ray">
      <ScanCard
        src={xray}
        alt="X-ray of a right wrist"
        to="02.1.3.1"
        label="Expand X-ray"
        title="Right wrist"
        findings="No acute fracture or dislocation."
      />
      <OriginalFile heading="Report details" dateLabel="Report date" date="5 Jan 2027" name="Original report" />
    </Screen>
  )
}

export const XRayExpanded = () => (
  <ImageViewer title="Right wrist" date="5 Jan 2027" src={xray} alt="X-ray of a right wrist" close="02.1.3" />
)
