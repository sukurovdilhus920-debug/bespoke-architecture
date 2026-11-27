import { useEffect, useRef, type PointerEvent } from 'react'

const images = [
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120544_94be5de4-0f4f-494c-bb78-c532290040a6.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120601_5c6e4705-b992-4227-9dff-9b000351c283.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120619_7bc65416-a3d7-4e8c-9929-743f233378fe.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120627_b40a97b0-c5fa-408c-a77e-dc8fa44f8584.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120635_515cde41-2dc6-48ce-a236-088a5bc74ca8.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260725_120645_5a1170c6-145b-477b-abd2-f8620acccd8d.png&w=1920&q=85',
]

// Fallback to the raw CloudFront PNG original if the webp proxy fails
const toOriginal = (src: string) => new URL(src).searchParams.get('url') ?? src

const SPEED = 0.8

export default function ImageMarquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const offset = useRef(0)
  const velocity = useRef(0)
  const dragging = useRef(false)
  const dragStartX = useRef(0)
  const dragStartOffset = useRef(0)
  const lastX = useRef(0)
  const lastT = useRef(0)

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const track = trackRef.current
      if (track) {
        if (!dragging.current) {
          if (Math.abs(velocity.current) > 0.1) {
            offset.current += velocity.current
            velocity.current *= 0.95
          } else {
            velocity.current = 0
            offset.current -= SPEED
          }
        }
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          if (offset.current <= -halfWidth) offset.current += halfWidth
          if (offset.current > 0) offset.current -= halfWidth
        }
        track.style.transform = `translate3d(${offset.current}px, 0, 0)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    velocity.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStartX.current = e.clientX
    dragStartOffset.current = offset.current
    lastX.current = e.clientX
    lastT.current = performance.now()
    e.currentTarget.classList.add('cursor-grabbing')
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    const now = performance.now()
    const dt = Math.max(now - lastT.current, 1)
    const dx = e.clientX - lastX.current
    velocity.current = (dx / dt) * 16 // normalize to ~60fps
    lastX.current = e.clientX
    lastT.current = now
    offset.current = dragStartOffset.current + (e.clientX - dragStartX.current)
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    dragging.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    e.currentTarget.classList.remove('cursor-grabbing')
  }

  return (
    <section className="relative py-4 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[80px] sm:h-[100px] z-10">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z" fill="white" />
        </svg>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex w-max gap-3 sm:gap-4 py-4 select-none cursor-grab touch-pan-y"
        style={{ willChange: 'transform' }}
      >
        {[...images, ...images].map((src, i) => (
          <div key={i} className="w-60 h-80 sm:w-80 sm:h-[32rem] flex-shrink-0 rounded-2xl overflow-hidden">
            <img
              src={src}
              alt=""
              loading="lazy"
              draggable={false}
              className="w-full h-full object-cover pointer-events-none"
              onError={(e) => {
                const img = e.currentTarget
                if (!img.dataset.fallback) {
                  img.dataset.fallback = '1'
                  img.src = toOriginal(src)
                }
              }}
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[80px] sm:h-[100px] z-10">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
