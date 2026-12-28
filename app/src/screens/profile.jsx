import { useState } from 'react'
import {
  Bell,
  Download,
  HeartPulse,
  IdCard,
  Leaf,
  LogOut,
  Settings as Gear,
  ShieldCheck,
  Sparkle,
  Trash2,
} from 'lucide-react'
import { Row, Screen, Sheet, Source, SwitchList } from '../composite-components/index.js'
import {
  Badge,
  Button,
  Card,
  Facts,
  Menu,
  MoreLink,
  Notice,
  PersonCard,
  SectionTitle,
  Stack,
  Text,
  TextBlock,
} from '../core-components/index.js'
import { Bubble, Inhaler, Lungs, TargetArrow, ZipFolder } from '../icons.jsx'
import { resetStore, store } from '../store.js'

const updateInChat = (
  <Button to="04.4" icon={Bubble}>
    Update in Chat
  </Button>
)

export function Profile() {
  return (
    <Screen tab="Profile" title="Profile">
      <Stack className="groups quiet">
        <PersonCard initials="AS" name="Ananya Singh" to="04.4" />
        <Row
          icon={Sparkle}
          title="My Plan"
          sub="30 days of free premium"
          note={<MoreLink>Manage plan</MoreLink>}
          value={<Badge kind="premium">Premium</Badge>}
          chevron={false}
          className="plan"
        />
        <Card className="lines">
          <Row icon={IdCard} title="Personal details" to="04.1" />
          <Row icon={HeartPulse} title="Health history" to="04.2" />
          <Row icon={TargetArrow} title="Goals & preferences" />
        </Card>
        <Card className="lines">
          <Row icon={ShieldCheck} title="Privacy & consent" to="04.5.2" />
          <Row icon={Gear} title="Account settings" to="04.5" />
        </Card>
      </Stack>
    </Screen>
  )
}

export function PersonalDetails() {
  return (
    <Screen tab="Profile" back="04" title="Personal details" footer={updateInChat}>
      <Facts
        className="card personal"
        items={[
          ['Name', 'Ananya Singh'],
          ['Date of birth', '14 Aug 1994'],
          ['Sex', 'Female'],
          ['Height', '165 cm'],
          ['Weight', '68.4 kg'],
          ['Blood group', 'B+'],
          ['City', 'Patna'],
        ]}
      />
    </Screen>
  )
}

export function MedicalHistory() {
  return (
    <Screen tab="Profile" back="04" title="Medical history & allergies" footer={updateInChat}>
      <SectionTitle muted>Conditions</SectionTitle>
      <Row icon={Lungs} title="Asthma" sub="Diagnosed in 2018" chevron={false} />
      <SectionTitle muted>Allergies</SectionTitle>
      <Row icon={Leaf} title="Pollen" sub="Sneezing and itchy eyes" chevron={false} />
    </Screen>
  )
}

export function Medications() {
  return (
    <Screen tab="Profile" back="04" title="Current medications" footer={updateInChat}>
      <Row icon={Inhaler} title="Salbutamol inhaler" sub="As needed" chevron={false} className="tall" />
      <Source muted title="Prescription" date="21 Jan 2027" to="02.1.2" />
    </Screen>
  )
}

export function Settings({ logout }) {
  return (
    <Screen
      tab="Profile"
      back="04"
      title="Account settings"
      overlay={
        logout && (
          <Sheet title="Log out?" close="04.5" centered plain>
            <Text kind="logout">Your saved data will still be here when you sign back in.</Text>
            <Button to="00.1" onClick={resetStore}>
              Log out
            </Button>
            <Button kind="text" to="04.5">
              Cancel
            </Button>
          </Sheet>
        )
      }
    >
      <Text kind="caption">+91 •••••• {store.phone}</Text>
      <Menu
        framed
        items={[
          { icon: Bell, label: 'Notifications', to: '04.5.1' },
          { icon: ShieldCheck, label: 'Privacy and consent', to: '04.5.2' },
          { icon: Download, label: 'Export data', to: '04.5.3' },
          { icon: Trash2, label: 'Delete account', to: '04.5.4', danger: true },
          { icon: LogOut, label: 'Log out', to: '04.5.5' },
        ]}
      />
    </Screen>
  )
}

const PREFERENCES = [
  ['records', 'Record updates', 'When a report is ready'],
  ['replies', 'Chat replies', 'When a reply is ready'],
  ['reminders', 'Health reminders', 'Reminders you set in Chat'],
]

export function NotificationPreferences() {
  const [on, setOn] = useState(store.notifications)
  const toggle = (key) => {
    store.notifications = { ...on, [key]: !on[key] }
    setOn(store.notifications)
  }
  return (
    <Screen tab="Profile" back="04.5" title="Notifications">
      <SwitchList
        items={PREFERENCES}
        on={on}
        onToggle={toggle}
        note="Health details stay hidden on your lock screen."
      />
    </Screen>
  )
}

export function PrivacySettings() {
  return (
    <Screen tab="Profile" back="04.5" title="Privacy and consent">
      <Card className="active-consent">
        <h2>
          <ShieldCheck /> Health data consent <Badge kind="active">Active</Badge>
        </h2>
        <p>Health Circuit stores your records and uses AI to update your profile and trackers.</p>
      </Card>
      <Button kind="underlined">Read privacy policy</Button>
      <TextBlock
        kind="withdraw"
        title="Withdraw consent"
        text="This stops AI processing. Your saved records remain in your account."
      >
        <Button kind="outline">Review withdrawal</Button>
      </TextBlock>
    </Screen>
  )
}

export function ExportData() {
  return (
    <Screen tab="Profile" back="04.5" title="Export data" footer={<Button>Prepare export</Button>}>
      <Notice
        tone="roomy"
        icon={ZipFolder}
        title="Download your data"
        text="Your ZIP file includes your profile, medical records, tracker history and chats."
      >
        <small>Keep this file private.</small>
      </Notice>
    </Screen>
  )
}

export function DeleteAccount() {
  return (
    <Screen
      tab="Profile"
      back="04.5"
      title="Delete account"
      footer={
        <>
          <Button kind="danger">Continue to verification</Button>
          <Button kind="text" to="04.5">
            Cancel
          </Button>
        </>
      }
    >
      <Notice
        tone="roomy red"
        icon={Trash2}
        title="Delete your account?"
        text="Your profile, medical records, tracker history and chats will be permanently deleted."
      >
        <Button kind="text" to="04.5.3">
          Export data first
        </Button>
      </Notice>
    </Screen>
  )
}
