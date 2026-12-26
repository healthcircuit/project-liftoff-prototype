export function DayStrip({ days }) {
  return (
    <ol className="days">
      {days.map(([day, date]) => (
        <li key={day} aria-current={day === 'Today' ? 'date' : undefined}>
          {day}
          <span>{date}</span>
        </li>
      ))}
    </ol>
  )
}
