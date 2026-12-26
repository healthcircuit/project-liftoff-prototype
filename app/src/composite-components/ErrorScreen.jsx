import { Button, Notice } from '../core-components/index.js'
import { Screen } from './Screen.jsx'

export function ErrorScreen({ action, to, second, secondTo, ...notice }) {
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
