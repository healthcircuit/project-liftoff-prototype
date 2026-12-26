import { Search, X } from 'lucide-react'
import { IconButton, TextInput } from '../core-components/index.js'

export function SearchBox({ label, value, onChange, round, clearable }) {
  return (
    <div className={round ? 'search round' : 'search'}>
      <Search />
      <TextInput label={label} value={value} onChange={onChange} />
      {clearable && value && <IconButton label="Clear search" icon={X} onClick={() => onChange('')} />}
    </div>
  )
}
