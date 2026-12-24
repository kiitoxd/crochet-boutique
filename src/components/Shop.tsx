import { useRef, useState } from 'react'
import { brand } from '../data/brand'
import { pieces, type Piece } from '../data/catalog'
import { Dialog } from './Dialog'
import './Shop.css'

function InstagramCard({ piece }: { piece: Piece }) {
  const [loading, setLoading] = useState(true)

  return <div className="showcase-post-wrap">
    {loading && <div className="embed-loading" role="status"><span className="stitch-loader" aria-hidden="true" />loading the instagram post…</div>}
    <iframe className="showcase-post" title={`${piece.name} instagram post`} src={`${brand.instagramOrigin}/${piece.post}/embed/`} loading="lazy" onLoad={() => setLoading(false)} />
  </div>
}

export function Shop() {
  const track = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const [active, setActive] = useState(0)
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]))
  const [preview, setPreview] = useState<Piece | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)
  const last = pieces.length - 1
  const goTo = (index: number) => {
    const viewport = track.current
    if (viewport) viewport.scrollTo({ left: Math.max(0, Math.min(last, index)) * viewport.clientWidth })
  }

  return (
    <section className="featured" id="shop" aria-labelledby="shop-title">
      <div className="section-wrap">
        <div className="section-heading">
          <div><p className="eyebrow">off the hook</p><h2 className="section-title" id="shop-title">a few favorite <em>stitches.</em></h2></div>
          <p>see something you like? send its name in an instagram dm and we’ll confirm the price and whether it’s available.</p>
        </div>
        <div className="showcase-controls">
          <p aria-live="polite" aria-atomic="true">piece {active + 1} of {pieces.length}</p>
          <div>
            <button type="button" aria-label="previous piece" aria-controls="piece-slides" aria-disabled={active === 0} onClick={() => goTo(active - 1)}>←</button>
            <button type="button" aria-label="next piece" aria-controls="piece-slides" aria-disabled={active === last} onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
        <div className="showcase-track" id="piece-slides" ref={track} role="group" aria-label="swipe or use the arrow keys to browse pieces" tabIndex={0}
          onPointerDown={(event) => {
            swiped.current = false
            if (event.pointerType === 'touch' && event.isPrimary) touchStart.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerCancel={() => { touchStart.current = null }}
          onPointerUp={(event) => {
            const start = touchStart.current
            if (!start || event.pointerType !== 'touch' || !event.isPrimary) return
            touchStart.current = null
            const dx = event.clientX - start.x
            if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(event.clientY - start.y)) return
            swiped.current = true
            goTo(active + (dx < 0 ? 1 : -1))
          }}
          onClickCapture={(event) => {
            if (!swiped.current || event.detail === 0) return
            swiped.current = false
            event.preventDefault()
            event.stopPropagation()
          }}
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget
            const index = Math.max(0, Math.min(last, Math.round(scrollLeft / clientWidth)))
            setActive(index)
            setVisited((previous) => previous.has(index) ? previous : new Set([...previous, index]))
          }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return
            const { key } = event
            if (key !== 'ArrowLeft' && key !== 'ArrowRight' && key !== 'Home' && key !== 'End') return
            const index = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last }[key]
            event.preventDefault()
            goTo(index)
          }}>
          {pieces.map((piece, index) => (
            <article className="showcase-slide" key={piece.post} inert={index !== active}>
              <div className={`showcase-art showcase-art--${piece.motif}`}>
                {visited.has(index) && <InstagramCard piece={piece} />}
                <button type="button" className="showcase-preview" onClick={() => { setPreviewLoading(true); setPreview(piece) }} aria-label={`take a closer look at ${piece.name}`}>take a closer look <span aria-hidden="true">↗</span></button>
              </div>
              <div className="showcase-copy">
                <p className="eyebrow">{piece.category}</p>
                <h3>{piece.name}</h3>
                <p>{piece.description}</p>
                {piece.priceEgp !== undefined && <p className="showcase-price"><span className="price-label">price</span> {piece.priceEgp} EGP</p>}
                <div className="showcase-links">
                  <a className="button" href={brand.orderUrl} aria-label={`${piece.custom ? 'ask about a custom piece' : 'dm to order'}: ${piece.name}`}>{piece.custom ? 'ask about a custom piece' : 'dm to order'} <span aria-hidden="true">↗</span></a>
                  <a className="text-link" href={`${brand.instagramOrigin}/${piece.post}/`} aria-label={`see the original post: ${piece.name}`}>see the original post <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {preview && <Dialog title={`a closer look: ${preview.name}`} onClose={() => setPreview(null)}>
        <p className="preview-fallback">can’t see it here? <a className="text-link" href={`${brand.instagramOrigin}/${preview.post}/`}>open the post on instagram</a>.</p>
        <div className="embed-wrap">
          {previewLoading && <div className="embed-loading" role="status"><span className="stitch-loader" aria-hidden="true" />loading the instagram post…</div>}
          <iframe className="showcase-embed" title={`${preview.name} instagram post`} src={`${brand.instagramOrigin}/${preview.post}/embed/`} onLoad={() => setPreviewLoading(false)} />
        </div>
      </Dialog>}
    </section>
  )
}
