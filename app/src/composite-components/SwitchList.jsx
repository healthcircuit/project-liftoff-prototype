import { Switch, Text } from '../core-components/index.js'

export function SwitchList({ items, on, onToggle, note }) {
  return (
    <div className="switches">
      {items.map(([key, label, text]) => (
        <Switch key={key} label={label} text={text} checked={on[key]} onChange={() => onToggle(key)} />
      ))}
      <Text>{note}</Text>
    </div>
  )
}
