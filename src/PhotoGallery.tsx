import { useEffect, useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'

// Web-sized copies of the photos, keyed by path.
const IMAGES = import.meta.glob<string>('./assets/photography/web/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Where the photos link to. To send one to its own post instead, change that photo's `link`.
const INSTAGRAM_PROFILE = 'https://www.instagram.com/taylor_with_a_t'

type Photo = {
  file: string
  shape: 'wide' | 'tall'
  alt: string
  link: string
}

// The first half goes in the top row and the rest in the bottom row.
const PHOTOS: Photo[] = [
  { file: 'SeattleGrunge-3', shape: 'wide', alt: 'Seattle waterfront with the Great Wheel and the Space Needle', link: INSTAGRAM_PROFILE },
  { file: 'BehindBars-3', shape: 'tall', alt: 'Ferry at a dock seen through a chain-link fence', link: INSTAGRAM_PROFILE },
  { file: 'Seattle-3', shape: 'wide', alt: 'Public Market Center sign lit up at dusk', link: INSTAGRAM_PROFILE },
  { file: 'BehindBars-1', shape: 'tall', alt: 'Empty train tracks under heavy clouds, seen through bars', link: INSTAGRAM_PROFILE },
  { file: 'Forgotten', shape: 'tall', alt: 'Bicycle locked to a tree, framed by a metal post', link: INSTAGRAM_PROFILE },
  { file: 'NatureAndBuilding-2', shape: 'wide', alt: 'Cobbled path beside an ivy-covered brick building', link: INSTAGRAM_PROFILE },
  { file: 'Seattle-2', shape: 'tall', alt: 'Looking straight up between tall buildings', link: INSTAGRAM_PROFILE },
  { file: 'Seattle-1', shape: 'wide', alt: 'Row of bare trees with the Space Needle behind them', link: INSTAGRAM_PROFILE },
  { file: 'SeattleGrunge-1', shape: 'wide', alt: 'Street leading to the Public Market sign at night', link: INSTAGRAM_PROFILE },
  { file: 'UPFPOW-1', shape: 'tall', alt: 'Curved building against a clear sky', link: INSTAGRAM_PROFILE },
  { file: 'NatureAndBuilding-3', shape: 'wide', alt: 'Corner of an ivy-covered building against the sky', link: INSTAGRAM_PROFILE },
  { file: 'UPFPOW-3', shape: 'tall', alt: 'Light pole rising above a modern building', link: INSTAGRAM_PROFILE },
  { file: 'SkyBehindPole', shape: 'wide', alt: 'Concrete overhang and pole against bright clouds', link: INSTAGRAM_PROFILE },
  { file: 'SkyBehindLightPole', shape: 'wide', alt: 'Street light standing over a highway overpass', link: INSTAGRAM_PROFILE },
  { file: 'SkyBehindComsPole', shape: 'wide', alt: 'Utility pole beneath scattered clouds', link: INSTAGRAM_PROFILE },
]

const MIDDLE = Math.ceil(PHOTOS.length / 2)
const ROWS = [PHOTOS.slice(0, MIDDLE), PHOTOS.slice(MIDDLE)]

// Each row repeats its photos so it can loop without a gap in either direction.
// The carousel-scroll animation in App.css moves by one copy, so it depends on this number.
const COPIES = [0, 1, 2, 3]
// Only this copy is available to keyboards and screen readers.
const MAIN_COPY = 1

/** A row that drifts on its own (in CSS) and can also be swiped, scrolled or dragged sideways. */
function PhotoRow({ photos }: { photos: Photo[] }) {
  const rowRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const drag = useRef({ active: false, moved: false, startX: 0, lastX: 0 })

  const copyWidth = () => (trackRef.current?.offsetWidth ?? 0) / COPIES.length

  // Start one copy in, so there's room to scroll both ways.
  useEffect(() => {
    if (rowRef.current) rowRef.current.scrollLeft = copyWidth()
  }, [])

  // Jump by exactly one copy before reaching either end. The photos line up, so it isn't visible.
  const keepLooping = () => {
    const row = rowRef.current
    const width = copyWidth()
    if (!row || !width || row.querySelector(':focus-visible')) return
    if (row.scrollLeft < width * 0.5) row.scrollLeft += width
    else if (row.scrollLeft > width * 1.5) row.scrollLeft -= width
  }

  // Touch and trackpads scroll natively. These handlers add dragging with a mouse.
  const startDrag = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { active: true, moved: false, startX: event.clientX, lastX: event.clientX }
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state.active) return
    if (event.buttons === 0) {
      state.active = false
      return
    }
    if (!state.moved) {
      if (Math.abs(event.clientX - state.startX) < 5) return
      state.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    event.currentTarget.scrollLeft -= event.clientX - state.lastX
    state.lastX = event.clientX
  }

  const endDrag = () => {
    drag.current.active = false
  }

  // Letting go after a drag shouldn't open the photo's link.
  const ignoreClickAfterDrag = (event: MouseEvent) => {
    if (drag.current.moved) event.preventDefault()
    drag.current.moved = false
  }

  return (
    <div
      ref={rowRef}
      className="photo-row"
      onScroll={keepLooping}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={ignoreClickAfterDrag}
    >
      <ul ref={trackRef} className="photo-track">
        {COPIES.map((copy) =>
          photos.map(({ file, shape, alt, link }) => (
            <li key={`${file}-${copy}`} aria-hidden={copy !== MAIN_COPY}>
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${alt} (view on Instagram)`}
                tabIndex={copy === MAIN_COPY ? undefined : -1}
                draggable={false}
              >
                <img
                  src={IMAGES[`./assets/photography/web/${file}.jpg`]}
                  width={shape === 'wide' ? 1000 : 800}
                  height={shape === 'wide' ? 800 : 1000}
                  alt={alt}
                  loading="lazy"
                  draggable={false}
                />
              </a>
            </li>
          )),
        )}
      </ul>
    </div>
  )
}

export default function PhotoGallery() {
  return (
    <div className="photo-carousel">
      {ROWS.map((photos, row) => (
        <PhotoRow key={row} photos={photos} />
      ))}
    </div>
  )
}
