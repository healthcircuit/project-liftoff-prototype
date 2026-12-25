import { CameraOff, FileExclamationPoint, WifiOff } from 'lucide-react'
import { CalendarWrench, CloudClock, LockClock } from '../icons.jsx'
import { Button, Notice, Screen } from '../ui.jsx'

function ErrorScreen({ action, to, second, secondTo, ...notice }) {
  return (
    <Screen
      footer={
        <>
          <Button to={to}>{action}</Button>
          {second && (
            <Button kind="text" to={secondTo}>
              {second}
            </Button>
          )}
        </>
      }
    >
      <Notice tone="error" {...notice} />
    </Screen>
  )
}

export const NoInternet = () => (
  <ErrorScreen
    icon={WifiOff}
    title="No internet connection"
    text="Check your Wi-Fi or mobile data, then try again."
    action="Try again"
    to="01.1"
  />
)

export const Unavailable = () => (
  <ErrorScreen
    icon={CloudClock}
    title="Service unavailable"
    text="We can’t reach Health Circuit right now. Try again in a few minutes."
    action="Try again"
    to="01.1"
  />
)

export const SessionExpired = () => (
  <ErrorScreen
    icon={LockClock}
    title="Session expired"
    text="Sign in again to access your health records."
    action="Sign in"
    to="00.2"
  />
)

export const CameraDenied = () => (
  <ErrorScreen
    icon={CameraOff}
    title="Camera access is off"
    text="Allow camera access in Settings to take a photo of your record."
    action="Open settings"
    second="Choose file instead"
    secondTo="02.1.4.1?go"
  />
)

export const UploadFailed = () => (
  <ErrorScreen
    icon={FileExclamationPoint}
    title="Something went wrong"
    text="We couldn’t upload your report."
    action="Retry upload"
    to="02.1.4.1?go"
    second="Cancel"
    secondTo="02.1"
  />
)

export const Maintenance = () => (
  <ErrorScreen
    icon={CalendarWrench}
    title="Scheduled maintenance"
    text="Health Circuit is temporarily offline for an update."
    action="Check availability"
    to="01.1"
  />
)
