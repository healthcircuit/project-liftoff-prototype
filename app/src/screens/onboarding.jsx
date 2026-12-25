import { useEffect, useState } from 'react'
import { Moon } from 'lucide-react'
import { Bubble, Document, Drop, Person } from '../icons.jsx'
import { store } from '../store.js'
import { Button, Row, Screen } from '../ui.jsx'
import { Bot, Chat, Me } from './chat.jsx'
import { Tile } from './home.jsx'

export function Welcome() {
  return (
    <main className="screen welcome">
      <div className="logo" aria-hidden="true" />
      <h1>Health Circuit</h1>
      <p className="tagline">Connecting the Dots in Health.</p>
      <p className="intro">Keep your records and track your health in one place.</p>
      <Button to="00.2">Get started</Button>
    </main>
  )
}

export function SignIn() {
  const savePhone = (event) => {
    const digits = event.target.value.replace(/\D/g, '')
    store.phone = digits.length >= 4 ? digits.slice(-4) : '4821'
  }
  return (
    <Screen footer={<Button to="00.3">Send code</Button>}>
      <div className="intro-block">
        <h1>Sign up or sign in</h1>
        <p>Enter your mobile number to get a verification code.</p>
      </div>
      <label className="phone">
        <span>+91</span>
        <input type="tel" placeholder="Mobile number" aria-label="Mobile number" maxLength={12} onChange={savePhone} />
      </label>
    </Screen>
  )
}

export function VerifyNumber() {
  const [code, setCode] = useState('482165')
  const [wait, setWait] = useState(24)

  useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  return (
    <Screen footer={<Button to="00.4">Verify</Button>}>
      <div className="intro-block">
        <h1>Verify your number</h1>
        <p>
          Enter the 6-digit code sent to
          <br />
          +91 •••••• {store.phone}
        </p>
      </div>
      <div className="code">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} aria-hidden="true">
            {code[i]}
          </span>
        ))}
        <input
          aria-label="6-digit code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
        />
      </div>
      <div className="resend">
        {wait ? (
          <p>Resend in {wait}s</p>
        ) : (
          <Button kind="text" onClick={() => setWait(24)}>
            Resend code
          </Button>
        )}
        <Button kind="text" to="00.2">
          Change number
        </Button>
      </div>
    </Screen>
  )
}

const CONSENT = [
  [Document, 'Your health data', 'We store the details and records you share.'],
  [Bubble, 'AI processing', 'AI reads your messages and files to update your profile and trackers.'],
  [Person, 'Your choice', 'You can withdraw consent in Profile.'],
]

export function Consent() {
  return (
    <Screen
      title="Privacy and consent"
      footer={
        <>
          <Button to="00.5">Agree and continue</Button>
          <Button kind="text" to="00.1">
            Decline
          </Button>
        </>
      }
    >
      <ul className="consent">
        {CONSENT.map(([Icon, title, text]) => (
          <li key={title}>
            <Icon />
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <Button kind="underlined">Read privacy policy</Button>
    </Screen>
  )
}

export function ProfileSetup() {
  return (
    <Chat
      title="Set up your profile"
      back={null}
      tab={null}
      attach={false}
      action={
        <Button kind="text" to="00.6">
          Skip
        </Button>
      }
      above={<Button to="00.6">Go to Home</Button>}
    >
      <Bot>What should I call you?</Bot>
      <Me>Ananya.</Me>
      <Bot>Hi Ananya. What would you like to track?</Bot>
      <Me>Sleep and water. I slept 7h 30m and drank 500 mL today.</Me>
      <Bot>Saved both. Your Home screen is ready.</Bot>
    </Chat>
  )
}

export function FirstHome() {
  return (
    <Screen
      tab="Home"
      footer={
        <Button to="03" icon={Bubble}>
          Log in Chat
        </Button>
      }
    >
      <div className="today first">
        <h1>
          Hi Ananya
          <br />
          Today
        </h1>
        <span>21 Jan 2027</span>
      </div>
      <div className="tiles first">
        <Tile icon={Moon} title="Sleep" value="7h 30m" to="02.7" />
        <Tile icon={Drop} title="Water" value="500 mL" to="02.6" />
      </div>
      <Row icon={Document} title="Upload your first record" to="02.1.6" />
    </Screen>
  )
}
