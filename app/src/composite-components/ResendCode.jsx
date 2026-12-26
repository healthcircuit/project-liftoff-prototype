import { useEffect, useState } from 'react'
import { Button, Text } from '../core-components/index.js'

export function ResendCode({ changeTo }) {
  const [wait, setWait] = useState(24)

  useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  return (
    <div className="resend">
      {wait ? (
        <Text>Resend in {wait}s</Text>
      ) : (
        <Button kind="text" onClick={() => setWait(24)}>
          Resend code
        </Button>
      )}
      <Button kind="text" to={changeTo}>
        Change number
      </Button>
    </div>
  )
}
