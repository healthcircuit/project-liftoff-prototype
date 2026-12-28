import { Mic, Plus, Send } from 'lucide-react'
import { IconButton, TextInput } from '../core-components/index.js'

export function Composer({ value, onChange, onSubmit, attachTo }) {
  return (
    <form className="composer" onSubmit={onSubmit}>
      <IconButton to={attachTo} label="Attach" icon={Plus} />
      <TextInput label="Ask Health Circuit" value={value} onChange={onChange} />
      {value ? (
        <IconButton type="submit" className="send" label="Send" icon={Send} />
      ) : (
        <IconButton className="mic" label="Speak" icon={Mic} />
      )}
    </form>
  )
}
