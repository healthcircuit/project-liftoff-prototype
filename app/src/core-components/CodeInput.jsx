export function CodeInput({ value, onChange }) {
  return (
    <div className="code">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} aria-hidden="true">
          {value[i]}
        </span>
      ))}
      <input
        aria-label="6-digit code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, ''))}
      />
    </div>
  )
}
