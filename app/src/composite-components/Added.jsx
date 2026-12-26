import { Stack, TextBlock } from '../core-components/index.js'

export function Added({ from, date, children }) {
  return (
    <>
      <TextBlock kind="added" title={`Added from a ${from}`} text={date} />
      <Stack className="lead">{children}</Stack>
    </>
  )
}
