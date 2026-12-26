import { Card, ExpandableImage } from '../core-components/index.js'

export function ScanCard({ src, alt, to, label, title, findings }) {
  return (
    <Card className="xray">
      <ExpandableImage src={src} alt={alt} to={to} label={label} />
      <h2>{title}</h2>
      <small>Radiologist’s findings</small>
      <p>{findings}</p>
    </Card>
  )
}
