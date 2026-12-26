export function BarChart({ label, days, data }) {
  const max = Math.max(...data)
  return (
    <div className="bars" role="img" aria-label={label}>
      {data.map((value, i) => (
        <div key={days[i]}>
          <span style={{ height: `${(value / max) * 78}%` }} />
          {days[i]}
        </div>
      ))}
    </div>
  )
}
