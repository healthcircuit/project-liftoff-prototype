import { useState } from 'react'
import { Bell, ClipboardPlus, Download, Leaf, LogOut, Pill, ShieldCheck, Trash2 } from 'lucide-react'
import { Bubble, Document, Inhaler, Lungs, Person, ZipFolder } from '../icons.jsx'
import { href } from '../router.js'
import { resetStore, store } from '../store.js'
import { Badge, Button, Facts, Menu, Notice, Row, Screen, Sheet } from '../ui.jsx'

const updateInChat = (
  <Button to="04.4" icon={Bubble}>
    Update in Chat
  </Button>
)

export function Profile() {
  return (
    <Screen tab="Profile" footer={updateInChat}>
      {/* The wireframes show no way into Account settings, so the profile header opens it. */}
      <a className="person" href={href('04.5')} aria-label="Ananya Singh, account settings">
        <span>AS</span>
        <div>
          <h1>Ananya Singh</h1>
          <p>32 years · Patna</p>
        </div>
      </a>
      <div className="stack">
        <Row icon={Person} title="Personal details" sub="Age, height and blood group" to="04.1" />
        <Row icon={ClipboardPlus} title="Medical history & allergies" sub="1 condition · 1 allergy" to="04.2" />
        <Row icon={Pill} title="Current medications" sub="1 medication" to="04.3" />
      </div>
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
      <h2 className="section muted">Conditions</h2>
      <Row icon={Lungs} title="Asthma" sub="Diagnosed in 2018" chevron={false} />
      <h2 className="section muted">Allergies</h2>
      <Row icon={Leaf} title="Pollen" sub="Sneezing and itchy eyes" chevron={false} />
    </Screen>
  )
}

export function Medications() {
  return (
    <Screen tab="Profile" back="04" title="Current medications" footer={updateInChat}>
      <Row icon={Inhaler} title="Salbutamol inhaler" sub="As needed" chevron={false} className="tall" />
      <h2 className="section muted">Source</h2>
      <Row icon={Document} title="Prescription" sub="21 Jan 2027" link="View" to="02.1.2" />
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
            <p className="logout">Your saved data will still be here when you sign back in.</p>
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
      <p className="caption">+91 •••••• {store.phone}</p>
      <div className="settings">
        <Menu
          items={[
            { icon: Bell, label: 'Notifications', to: '04.5.1' },
            { icon: ShieldCheck, label: 'Privacy and consent', to: '04.5.2' },
            { icon: Download, label: 'Export data', to: '04.5.3' },
            { icon: Trash2, label: 'Delete account', to: '04.5.4', danger: true },
            { icon: LogOut, label: 'Log out', to: '04.5.5' },
          ]}
        />
      </div>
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
      <div className="switches">
        {PREFERENCES.map(([key, label, text]) => (
          <label key={key}>
            <span>
              {label}
              <small>{text}</small>
            </span>
            <input type="checkbox" role="switch" checked={on[key]} onChange={() => toggle(key)} />
          </label>
        ))}
        <p>Health details stay hidden on your lock screen.</p>
      </div>
    </Screen>
  )
}

export function PrivacySettings() {
  return (
    <Screen tab="Profile" back="04.5" title="Privacy and consent">
      <div className="card active-consent">
        <h2>
          <ShieldCheck /> Health data consent <Badge kind="active">Active</Badge>
        </h2>
        <p>Health Circuit stores your records and uses AI to update your profile and trackers.</p>
      </div>
      <Button kind="underlined">Read privacy policy</Button>
      <div className="withdraw">
        <h2>Withdraw consent</h2>
        <p>This stops AI processing. Your saved records remain in your account.</p>
        <Button kind="outline">Review withdrawal</Button>
      </div>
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
