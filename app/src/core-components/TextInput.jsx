export function TextInput({ label, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={label}
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
