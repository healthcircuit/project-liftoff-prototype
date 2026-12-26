import { useRef, useState } from 'react'

const clamp = (value, low, high) => Math.min(high, Math.max(low, value))

export function ZoomableImage({ src, alt }) {
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 })
  const pointers = useRef(new Map())
  const frame = useRef(null)

  const update = (change) =>
    setView((old) => {
      const next = change(old)
      const scale = clamp(next.scale, 1, 5)
      const { clientWidth, clientHeight } = frame.current
      const limitX = (clientWidth * (scale - 1)) / 2
      const limitY = (clientHeight * (scale - 1)) / 2
      return { scale, x: clamp(next.x, -limitX, limitX), y: clamp(next.y, -limitY, limitY) }
    })

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, [event.clientX, event.clientY])
  }

  const onPointerMove = (event) => {
    const before = pointers.current.get(event.pointerId)
    if (!before) return
    const now = [event.clientX, event.clientY]
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1]
    pointers.current.set(event.pointerId, now)
    if (other) {
      const gap = (point) => Math.hypot(point[0] - other[0], point[1] - other[1])
      const ratio = gap(now) / Math.max(gap(before), 1)
      update((old) => ({ ...old, scale: old.scale * ratio }))
    } else {
      update((old) => ({ ...old, x: old.x + now[0] - before[0], y: old.y + now[1] - before[1] }))
    }
  }

  const onPointerEnd = (event) => pointers.current.delete(event.pointerId)

  return (
    <div
      className="viewport"
      ref={frame}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onWheel={(event) => update((old) => ({ ...old, scale: old.scale * Math.exp(-event.deltaY / 500) }))}
    >
      <img
        src={src}
        alt={alt}
        draggable="false"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      />
    </div>
  )
}
