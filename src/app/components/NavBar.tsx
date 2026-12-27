"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const NAV_LINKS = [
  { href: "/", label: "home" },
  // { href: "/resume", label: "resume" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
]
export default function NavBar() {
  const pathname = usePathname() ?? "/"
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href))

  // While the mobile menu is open, close it on Escape or a tap outside
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  return (
    <nav ref={navRef} className="w-full fixed top-0 z-40">
      <div className="nav-glass max-w-6xl mx-auto mt-3 px-4 py-3 rounded-xl">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Home" onClick={() => setOpen(false)} className="flex items-center gap-3 no-underline">
            <div className="w-10 h-10 rounded-[10px] glass-button text-[var(--tertiary-color)] flex items-center justify-center font-bold">
              DR
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-white">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`nav-link text-sm font-medium ${isActive(l.href) ? "nav-link-active" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="md:hidden relative -mr-1 h-11 w-11 cursor-pointer rounded-[10px] text-white"
          >
            <span className={`absolute left-3 right-3 top-1/2 h-0.5 rounded bg-current transition-transform motion-reduce:transition-none ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute left-3 right-3 top-1/2 h-0.5 rounded bg-current transition-transform motion-reduce:transition-none ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>

        <div id="mobile-menu" hidden={!open} className="md:hidden mt-3 border-t border-white/15 pt-2">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`block px-1 py-3 text-lg font-medium ${isActive(l.href) ? "text-[var(--tertiary-color)]" : "text-white/85"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
