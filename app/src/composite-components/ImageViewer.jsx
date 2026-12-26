import { X } from 'lucide-react'
import { IconButton, ZoomableImage } from '../core-components/index.js'

export function ImageViewer({ title, date, src, alt, close }) {
  return (
    <main className="screen viewer">
      <header>
        <div>
          <h1>{title}</h1>
          <p>{date}</p>
        </div>
        <IconButton to={close} label="Close" icon={X} />
      </header>
      <ZoomableImage src={src} alt={alt} />
      <p>Pinch to zoom · Drag to pan</p>
    </main>
  )
}
