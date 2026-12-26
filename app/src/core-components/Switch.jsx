export function Switch({ label, text, checked, onChange }) {
  return (
    <label>
      <span>
        {label}
        <small>{text}</small>
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} />
    </label>
  )
}
