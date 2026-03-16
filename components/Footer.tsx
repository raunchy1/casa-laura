'use client'

import Link from 'next/link'
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  const footerLinks = [
    {
      title: t({ it: 'La Casa', en: 'The Villa', ro: 'Casa' }),
      links: [
        { label: t({ it: 'Panoramica', en: 'Overview', ro: 'Prezentare' }), href: '/villa' },
        { label: t({ it: 'Galleria', en: 'Gallery', ro: 'Galerie' }), href: '/gallery' },
        { label: t({ it: 'Servizi', en: 'Amenities', ro: 'Facilități' }), href: '/amenities' },
        { label: t({ it: 'Recensioni', en: 'Reviews', ro: 'Recenzii' }), href: '/#reviews' },
      ],
    },
    {
      title: 'Sardegna',
      links: [
        { label: t({ it: 'Esplora', en: 'Explore', ro: 'Explorează' }), href: '/explore' },
        { label: t({ it: 'Spiagge', en: 'Beaches', ro: 'Plaje' }), href: '/explore#beaches' },
        { label: t({ it: 'Esperienze', en: 'Experiences', ro: 'Experiențe' }), href: '/explore#experiences' },
        { label: t({ it: 'Ristoranti', en: 'Restaurants', ro: 'Restaurante' }), href: '/explore#restaurants' },
      ],
    },
    {
      title: t({ it: 'Prenotazioni', en: 'Bookings', ro: 'Rezervări' }),
      links: [
        { label: t({ it: 'Verifica disponibilità', en: 'Check availability', ro: 'Verifică disponibilitatea' }), href: '/availability' },
        { label: t({ it: 'Prenota diretto', en: 'Book direct', ro: 'Rezervă direct' }), href: '/book' },
        { label: t({ it: 'Prenota su Airbnb', en: 'Book on Airbnb', ro: 'Rezervă pe Airbnb' }), href: 'https://www.airbnb.it/', external: true },
        { label: t({ it: 'Contatti', en: 'Contact', ro: 'Contact' }), href: '/contact' },
      ],
    },
  ]

  return (
    <footer className="bg-ocean text-sand">
      {/* Main Footer */}
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-2xl text-sand block mb-4">
              Casa Laura
            </Link>
            <p className="text-sand/70 text-sm leading-relaxed max-w-xs mb-8">
              {t({ it: 'Appartamento con terrazza a Porto Taverna, Sardegna nord. A 2,1 km dalla spiaggia, vista sulle colline sarde e l\'isola di Tavolara.', en: 'Apartment with terrace in Porto Taverna, northern Sardinia. 2.1 km from the beach, with views over the Sardinian hills and Tavolara island.', ro: 'Apartament cu terasă la Porto Taverna, Sardinia de nord. La 2,1 km de plajă, cu vedere spre dealurile sardiene și insula Tavolara.' })}
            </p>

            <div className="space-y-2 text-sm text-sand/70">
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-sunset flex-shrink-0" />
                <span>Porto Taverna, Sardegna, Italia</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-sunset flex-shrink-0" />
                <a href="mailto:hello@casalaura.it" className="hover:text-sand transition-colors">
                  hello@casalaura.it
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-sunset flex-shrink-0" />
                <a href="tel:+39012345678" className="hover:text-sand transition-colors">
                  +39 012 345 678
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-sand/20 flex items-center justify-center text-sand/60 hover:text-sand hover:border-sand transition-colors duration-200"
                aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-sand/20 flex items-center justify-center text-sand/60 hover:text-sand hover:border-sand transition-colors duration-200"
                aria-label="Facebook">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium tracking-widest uppercase text-sand/40 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {'external' in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-sand/70 hover:text-sand transition-colors duration-200">
                        {link.label} ↗
                      </a>
                    ) : (
                      <Link href={link.href}
                        className="text-sm text-sand/70 hover:text-sand transition-colors duration-200">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-sand/10">
        <div className="container-luxury py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand/40">
            © {new Date().getFullYear()} Casa Laura. {t({ it: 'Tutti i diritti riservati.', en: 'All rights reserved.', ro: 'Toate drepturile rezervate.' })}
          </p>
          <div className="flex items-center gap-6 text-xs text-sand/40">
            <Link href="/contact" className="hover:text-sand/70 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-sand/70 transition-colors">{t({ it: 'Termini di utilizzo', en: 'Terms of use', ro: 'Termeni de utilizare' })}</Link>
            <a href="https://www.airbnb.it/" target="_blank" rel="noopener noreferrer"
              className="hover:text-sand/70 transition-colors">
              {t({ it: 'Vedi su Airbnb', en: 'View on Airbnb', ro: 'Vezi pe Airbnb' })}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
