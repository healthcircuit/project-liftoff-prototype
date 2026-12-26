import { Card, Legend } from '../core-components/index.js'

export function Panel({ title, legend = [], children }) {
  return (
    <Card as="section" className="panel">
      <div>
        <h2>{title}</h2>
        {legend.map(({ name, color }) => (
          <Legend key={name} name={name} color={color} />
        ))}
      </div>
      {children}
    </Card>
  )
}
