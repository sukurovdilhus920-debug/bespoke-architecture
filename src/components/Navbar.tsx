import { useEffect, useState } from 'react'
import Logo from './Logo'

const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]'
const LINKS = ['Work', 'Index', 'Events', 'Projects']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 sm:py-5">
        <a href="#" aria-label="Bespoke Architecture Studio">
          <Logo />
        </a>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="group absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-[5px] p-2"
        >
          <span className="block w-6 h-[1.5px] bg-neutral-900 rounded-full transition-all duration-300 group-hover:w-5" />
          <span className="block w-6 h-[1.5px] bg-neutral-900 rounded-full transition-all duration-300 group-hover:w-5" />
        </button>

        <a
          href="#"
          className="hidden sm:inline-block text-sm font-medium text-white bg-neutral-900 rounded-full px-5 py-2.5 hover:bg-neutral-800 transition-colors"
        >
          Book a meeting
        </a>
        <div className="w-7 sm:hidden" />
      </nav>

      <div
        onClick={close}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-all duration-500 ${EASE} ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-hidden={!open}
        className={`fixed inset-0 sm:inset-auto sm:top-0 sm:right-0 sm:h-full sm:w-full sm:max-w-sm bg-white z-[70] flex flex-col px-4 sm:px-8 py-4 sm:py-5 transition-all duration-500 ${EASE} ${
          open
            ? 'opacity-100 translate-y-0 sm:translate-x-0 pointer-events-auto'
            : 'opacity-0 translate-y-full sm:translate-y-0 sm:translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="relative w-10 h-10 rounded-full hover:bg-neutral-100 flex items-center justify-center"
          >
            <span
              className={`absolute w-5 h-[1.5px] bg-neutral-900 rounded-full transition-all duration-500 ${EASE} ${
                open ? 'rotate-45' : 'rotate-0 -translate-y-[3px]'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-neutral-900 rounded-full transition-all duration-500 ${EASE} ${
                open ? '-rotate-45' : 'rotate-0 translate-y-[3px]'
              }`}
            />
          </button>
        </div>

        <ul className="mt-12 flex flex-col">
          {LINKS.map((label, i) => (
            <li key={label}>
              <a
                href="#"
                onClick={close}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' }}
                className={`inline-block text-3xl font-medium text-neutral-900 py-3 hover:text-neutral-500 transition-all duration-500 ${EASE} ${
                  open ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="pt-12">
          <a
            href="#"
            onClick={close}
            style={{ transitionDelay: open ? '400ms' : '0ms' }}
            className={`inline-block text-sm font-medium text-white bg-neutral-900 rounded-full px-6 py-3 hover:bg-neutral-800 transition-all duration-500 ${EASE} ${
              open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Book a meeting
          </a>
        </div>
      </aside>
    </>
  )
}
