const W = 400

export function LineChart({ label, days, series, min, max, ticks = [], height, values }) {
  const left = ticks.length ? 44 : 30
  const right = W - 30
  const top = values ? 40 : 12
  const bottom = height - 34
  const x = (i) => left + 18 + (i * (right - left - 18)) / (days.length - 1)
  const y = (v) => bottom - ((v - min) / (max - min)) * (bottom - top)

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${height}`} role="img" aria-label={label}>
      {ticks.length > 0 && <path className="axis" d={`M${left} ${top - 6}V${bottom + 6}H${W - 8}`} />}
      {ticks.map((tick) => (
        <g key={tick}>
          <path className="axis" d={`M${left - 4} ${y(tick)}h4`} />
          <text x={left - 9} y={y(tick) + 4.5} textAnchor="end">
            {tick}
          </text>
        </g>
      ))}
      {days.map((day, i) => (
        <text key={day} x={x(i)} y={height - 8} textAnchor="middle">
          {day}
        </text>
      ))}
      {series.map(({ name, color, data }) => (
        <g key={name} stroke={color} fill={color}>
          <polyline fill="none" strokeWidth="2.2" points={data.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
          {data.map((v, i) => (
            <circle key={days[i]} cx={x(i)} cy={y(v)} r="3.8" />
          ))}
        </g>
      ))}
      {values &&
        series[0].data.map((v, i) => (
          <text key={days[i]} className="point" x={x(i)} y={y(v) - 14} textAnchor="middle">
            {v}
          </text>
        ))}
    </svg>
  )
}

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
