import React, { useRef, useState } from 'react'

// Slide list with touch-friendly drag reordering (drag the ≡ handle) plus explicit ↑/↓ elsewhere.
export default function Sidebar({ slides, currentId, onSelect, onReorder, disabled }) {
  const listRef = useRef(null)
  const [drag, setDrag] = useState(null) // { id, from, to, y0, dy }

  const itemRects = () => [...listRef.current.querySelectorAll('[data-slide-item]')].map(el => el.getBoundingClientRect())

  const onPointerDown = (e, id, index) => {
    if (disabled || index === 0) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ id, from: index, to: index, y0: e.clientY, dy: 0, rects: itemRects(), scroll0: listRef.current.scrollTop })
  }
  const onPointerMove = (e) => {
    if (!drag) return
    const dy = e.clientY - drag.y0 + (listRef.current.scrollTop - drag.scroll0)
    const y = e.clientY
    // Final index = number of other items whose centre is above the finger (cover stays first).
    const scrolled = listRef.current.scrollTop - drag.scroll0
    let to = 0
    drag.rects.forEach((r, k) => { if (k !== drag.from && y + scrolled > r.top + r.height / 2) to++ })
    to = Math.max(1, to)
    // Auto-scroll near the edges.
    const box = listRef.current.getBoundingClientRect()
    if (y < box.top + 40) listRef.current.scrollTop -= 12
    if (y > box.bottom - 40) listRef.current.scrollTop += 12
    setDrag({ ...drag, dy, to })
  }
  const onPointerUp = () => {
    if (!drag) return
    const { from, to } = drag
    setDrag(null)
    if (from === to) return
    const ids = slides.map(s => s.id)
    const [moved] = ids.splice(from, 1)
    ids.splice(to, 0, moved)
    onReorder(ids)
  }

  let n = 0
  return (
    <nav className="sidebar scrollable" ref={listRef}>
      {slides.map((s, i) => {
        if (!s.removed) n++
        const isDragging = drag?.id === s.id
        let shift = 0
        if (drag && !isDragging) {
          const h = drag.rects[drag.from].height + 8
          if (drag.from < i && i <= drag.to) shift = -h
          if (drag.to <= i && i < drag.from) shift = h
        }
        return (
          <div
            key={s.id}
            data-slide-item
            className={`slide-item${s.id === currentId ? ' current' : ''}${s.removed ? ' removed' : ''}${isDragging ? ' dragging' : ''}`}
            style={{ transform: isDragging ? `translateY(${drag.dy}px)` : shift ? `translateY(${shift}px)` : undefined }}
            onClick={() => onSelect(s.id)}
          >
            <div className="thumb">
              {s.image ? <img src={`/api/${s.image}.jpg`} alt="" draggable={false} loading="lazy" /> : <div className="thumb-missing">{s.renderError ? 'render error' : 'rendering…'}</div>}
              <span className="num">{s.removed ? '✕' : n}</span>
              <span className="badges">
                {s.kind === 'new' && <b className="b-new">new</b>}
                {s.kind === 'duplicate' && <b className="b-dup">copy</b>}
                {s.hidden && <b className="b-hidden">hidden</b>}
                {s.hasInk && <b className="b-ink" title="Has annotations">✎</b>}
                {s.instruction?.trim() && <b className="b-instr" title="Has instruction">T</b>}
                {s.staleAnnotations && <b className="b-stale" title="Slide changed since you drew on it">!</b>}
              </span>
            </div>
            <div className="item-row">
              <span className="title">{s.title || '(untitled)'}</span>
              {i > 0 && !disabled && (
                <span
                  className="handle"
                  aria-label="Drag to reorder"
                  onPointerDown={e => onPointerDown(e, s.id, i)}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={() => setDrag(null)}
                  onClick={e => e.stopPropagation()}
                >≡</span>
              )}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
