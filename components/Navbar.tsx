'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { useLanguage, type Lang } from '@/contexts/LanguageContext'

const navLinks = [
  { label: { it: 'La Casa', en: 'The Villa', ro: 'Casa' }, href: '/villa' },
  { label: { it: 'Galleria', en: 'Gallery', ro: 'Galerie' }, href: '/gallery' },
  { label: { it: 'Servizi', en: 'Amenities', ro: 'Facilități' }, href: '/amenities' },
  { label: { it: 'Esplora', en: 'Explore', ro: 'Explorează' }, href: '/explore' },
  { label: { it: 'Recensioni', en: 'Reviews', ro: 'Recenzii' }, href: '/#reviews' },
  { label: { it: 'Prenota', en: 'Book', ro: 'Rezervă' }, href: '/book' },
  { label: { it: 'Contatti', en: 'Contact', ro: 'Contact' }, href: '/contact' },
]

const bookLabel = { it: 'Prenota ora', en: 'Book now', ro: 'Rezervă acum' }
const bookMobileLabel = { it: 'Prenota il tuo soggiorno', en: 'Book your stay', ro: 'Rezervă sejurul' }

const nextLangLabel: Record<Lang, string> = { it: 'EN', en: 'RO', ro: 'IT' }
const nextLang: Record<Lang, Lang> = { it: 'en', en: 'ro', ro: 'it' }

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { lang, setLang, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  const navBg = isHome
    ? isScrolled
      ? 'bg-sand/95 bg-blur border-b border-sand-dark shadow-card'
      : 'bg-transparent'
    : 'bg-sand/95 bg-blur border-b border-sand-dark shadow-card'

  const textColor = isHome && !isScrolled ? 'text-white' : 'text-ocean'
  const logoColor = isHome && !isScrolled ? 'text-white' : 'text-ocean'

  return (
    <>
      <nav className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        navBg
      )}>
        <div className="container-luxury">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link
              href="/"
              className={clsx('font-serif text-xl tracking-wide transition-colors duration-200', logoColor)}
            >
              Casa Laura
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    'nav-link transition-colors duration-200',
                    textColor,
                    pathname === link.href
                      ? 'opacity-100'
                      : 'opacity-70 hover:opacity-100'
                  )}
                >
                  {t(link.label)}
                </Link>
              ))}
            </div>

            {/* CTA + Lang Toggle + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLang(nextLang[lang])}
                className={clsx(
                  'text-xs font-medium tracking-widest uppercase transition-colors duration-200 px-2 py-1 border',
                  isHome && !isScrolled
                    ? 'border-white/40 text-white/80 hover:border-white hover:text-white'
                    : 'border-sand-dark text-stone hover:border-ocean hover:text-ocean'
                )}
              >
                {nextLangLabel[lang]}
              </button>

              <Link
                href="/book"
                className={clsx(
                  'hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-widest uppercase transition-all duration-300',
                  isHome && !isScrolled
                    ? 'bg-white text-ocean hover:bg-sand'
                    : 'bg-ocean text-sand hover:bg-ocean-light'
                )}
              >
                {t(bookLabel)}
              </Link>

              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={clsx('lg:hidden p-2 transition-colors duration-200', textColor)}
                aria-label="Toggle menu"
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={clsx(
        'fixed inset-0 z-40 bg-sand flex flex-col transition-all duration-400 ease-in-out',
        isMobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      )}>
        <div className="flex items-center justify-between h-18 px-4 sm:px-6 border-b border-sand-dark">
          <Link href="/" className="font-serif text-xl text-ocean">
            Casa Laura
          </Link>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-2 text-ocean"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 gap-5">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'font-serif text-2xl sm:text-display-sm text-ocean transition-colors duration-200 hover:text-sunset',
                'opacity-0 animate-fade-up',
                isMobileOpen ? 'opacity-100' : ''
              )}
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards' }}
            >
              {t(link.label)}
            </Link>
          ))}

          <div className="pt-8 border-t border-sand-dark">
            <Link
              href="/book"
              className="btn-primary w-full text-center"
            >
              {t(bookMobileLabel)}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
