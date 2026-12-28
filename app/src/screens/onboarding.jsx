import { useState } from 'react'
import { ChatScreen, ResendCode, Screen } from '../composite-components/index.js'
import { Bot, Button, CodeInput, InfoList, Logo, Me, PhoneInput, TextBlock } from '../core-components/index.js'
import { Bubble, Document, Person } from '../icons.jsx'
import { store } from '../store.js'

export function Welcome() {
  return (
    <main className="screen glass lavender welcome">
      <Logo />
      <h1>Health Circuit</h1>
      <p className="tagline">Connecting the Dots in Health.</p>
      <p className="intro">Keep your records and track your health in one place.</p>
      <Button to="00.2">Get started</Button>
    </main>
  )
}

export function SignIn() {
  const savePhone = (value) => {
    const digits = value.replace(/\D/g, '')
    store.phone = digits.length >= 4 ? digits.slice(-4) : '4821'
  }
  return (
    <Screen footer={<Button to="00.3">Send code</Button>}>
      <TextBlock
        kind="intro-block"
        heading="h1"
        title="Sign up or sign in"
        text="Enter your mobile number to get a verification code."
      />
      <PhoneInput onChange={savePhone} />
    </Screen>
  )
}

export function VerifyNumber() {
  const [code, setCode] = useState('482165')

  return (
    <Screen footer={<Button to="00.4">Verify</Button>}>
      <TextBlock
        kind="intro-block"
        heading="h1"
        title="Verify your number"
        text={
          <>
            Enter the 6-digit code sent to
            <br />
            +91 •••••• {store.phone}
          </>
        }
      />
      <CodeInput value={code} onChange={setCode} />
      <ResendCode changeTo="00.2" />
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
      <InfoList items={CONSENT} />
      <Button kind="underlined">Read privacy policy</Button>
    </Screen>
  )
}

export function ProfileSetup() {
  return (
    <ChatScreen
      title="Set up your profile"
      back={null}
      tab={null}
      attach={false}
      action={
        <Button kind="text" to="01.1">
          Skip
        </Button>
      }
      above={<Button to="01.1">Go to Home</Button>}
    >
      <Bot>What should I call you?</Bot>
      <Me>Ananya.</Me>
      <Bot>Hi Ananya. What would you like to track?</Bot>
      <Me>Sleep and water. I slept 7h 30m and drank 500 mL today.</Me>
      <Bot>Saved both. Your Home screen is ready.</Bot>
    </ChatScreen>
  )
}
