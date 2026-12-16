'use client'

import {useState} from 'react'
import {telHref} from '@/lib/format'

type HeaderProps = {
  agentName: string
  brokerage: string | null
  phone: string
  links: {href: string; label: string}[]
}

export function Header({agentName, brokerage, phone, links}: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 bg-white"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="leading-tight">
          <span className="block text-lg font-bold">{agentName}</span>
          {brokerage && <span className="block text-sm text-ink-soft">{brokerage}</span>}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="py-2 text-base hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref(phone)}
            className="rounded-md bg-plum px-4 py-2.5 text-base font-semibold whitespace-nowrap text-white hover:bg-plum-deep"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{phone}</span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="rounded-md px-3 py-2.5 text-base font-semibold hover:bg-mist lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full bg-white pb-6 shadow-xl lg:hidden"
      >
        <ul className="wrap">
          {[...links, {href: '#contact', label: 'Contact'}].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-xl font-semibold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
