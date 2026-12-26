import { Plus, Send } from 'lucide-react'
import { IconButton, TextInput } from '../core-components/index.js'

export function Composer({ value, onChange, onSubmit, attachTo, send }) {
  return (
    <form className="composer" onSubmit={onSubmit}>
      <IconButton to={attachTo} label="Attach" icon={Plus} />
      <TextInput label="Message" value={value} onChange={onChange} />
      {send && <IconButton type="submit" className="send" label="Send" icon={Send} />}
    </form>
  )
}
