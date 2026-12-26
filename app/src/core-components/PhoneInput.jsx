export function PhoneInput({ onChange }) {
  return (
    <label className="phone">
      <span>+91</span>
      <input
        type="tel"
        placeholder="Mobile number"
        aria-label="Mobile number"
        maxLength={12}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
