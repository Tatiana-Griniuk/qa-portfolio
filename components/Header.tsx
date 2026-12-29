'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { name } from '@/lib/profile'

const links = [
  { href: '/', label: 'Home' },
  { href: '/manual', label: 'Manual QA' },
  { href: '/automation', label: 'Automation' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-10 border-b border-dark-800 bg-dark-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
        <Link href="/" className="font-semibold text-white">
          {name}
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          {links.map(link => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`link-hover transition ${active ? 'text-white' : 'text-dark-400 hover:text-white'}`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link href="/#contact" className="link-hover text-dark-400 transition hover:text-white">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
