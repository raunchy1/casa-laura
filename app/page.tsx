'use client'

import Image from 'next/image'
import Link from 'next/link'
import { BedDouble, Bath, Users, Waves, Wifi, Wind, Sun, Eye } from 'lucide-react'
import Hero from '@/components/Hero'
import Gallery from '@/components/Gallery'
import ReviewCards from '@/components/ReviewCards'
import HostCard from '@/components/HostCard'
import CTASection from '@/components/CTASection'
import BookingWidget from '@/components/BookingWidget'
import HomeEditorial from '@/components/HomeEditorial'
import HomeAboutText from '@/components/HomeAboutText'
import listingData from '@/data/listingData.json'
import { useLanguage } from '@/contexts/LanguageContext'

export default function HomePage() {
  const { t } = useLanguage()

  const highlights = [
    { icon: BedDouble, label: `${listingData.rooms.bedrooms} ${t({ it: 'Camere', en: 'Bedrooms', ro: 'Dormitoare' })}` },
    { icon: Bath, label: `${listingData.rooms.bathrooms} ${t({ it: 'Bagno', en: 'Bathroom', ro: 'Baie' })}` },
    { icon: Users, label: `${t({ it: 'Fino a', en: 'Up to', ro: 'Până la' })} ${listingData.rooms.maxGuests} ${t({ it: 'ospiti', en: 'guests', ro: 'oaspeți' })}` },
    { icon: Waves, label: `2,1 km ${t({ it: 'dalla spiaggia', en: 'to the beach', ro: 'de plajă' })}` },
    { icon: Eye, label: t({ it: 'Vista colline', en: 'Hill views', ro: 'Vedere spre dealuri' }) },
    { icon: Wifi, label: t({ it: 'WiFi gratuito', en: 'Free WiFi', ro: 'WiFi gratuit' }) },
    { icon: Wind, label: t({ it: 'Aria condizionata', en: 'Air conditioning', ro: 'Aer condiționat' }) },
    { icon: Sun, label: t({ it: 'Terrazza coperta', en: 'Covered terrace', ro: 'Terasă acoperită' }) },
  ]

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Editorial Section */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Porto Taverna, Sardegna</p>
              <h2 className="font-serif text-2xl sm:text-display-md lg:text-display-lg text-ocean mb-6 text-balance">
                {t({ it: 'La tua vacanza all\'insegna della tranquillità', en: 'Your holiday of peace and tranquility', ro: 'Vacanța ta în semn de liniște' })}
              </h2>
              <div className="divider" />
              <HomeEditorial />
              <Link href="/villa" className="btn-primary">
                {t({ it: 'Scopri la casa', en: 'Discover the villa', ro: 'Descoperă casa' })}
              </Link>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={listingData.images.gallery[0].url}
                  alt="Casa Laura terrazza"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating card */}
              <div className="absolute bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-white shadow-luxury-lg p-4 sm:p-6 max-w-[170px] sm:max-w-[200px]">
                <p className="text-xs font-medium tracking-widest uppercase text-stone mb-2">Superhost</p>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sunset text-xs">★</span>
                  ))}
                </div>
                <p className="font-serif text-lg text-ocean">{listingData.host.rating}</p>
                <p className="text-xs text-stone">{listingData.host.reviewCount} {t({ it: 'recensioni', en: 'reviews', ro: 'recenzii' })}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Highlights */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-0 divide-x divide-y sm:divide-y-0 divide-sand-dark">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 py-8 px-4 text-center group">
                <Icon size={20} className="text-sunset" />
                <p className="text-xs text-ocean font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-3">{t({ it: 'Gli spazi', en: 'The spaces', ro: 'Spațiile' })}</p>
              <h2 className="font-serif text-display-md text-ocean">{t({ it: 'Una casa da ricordare', en: 'A home to remember', ro: 'O casă de neuitat' })}</h2>
            </div>
            <Link href="/gallery" className="btn-ghost hidden sm:flex text-sm">
              {t({ it: 'Galleria completa →', en: 'Full gallery →', ro: 'Galerie completă →' })}
            </Link>
          </div>

          <Gallery images={listingData.images.gallery} variant="featured" />

          <div className="mt-6 sm:hidden">
            <Link href="/gallery" className="btn-outline w-full text-center">
              {t({ it: 'Vedi tutte le foto', en: 'View all photos', ro: 'Vezi toate fotografiile' })}
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-ocean py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={listingData.images.gallery[3].url} alt="Soggiorno" fill className="object-cover" sizes="25vw" />
                </div>
                <div className="relative aspect-square overflow-hidden mt-8">
                  <Image src={listingData.images.gallery[2].url} alt="Terrazza" fill className="object-cover" sizes="25vw" />
                </div>
                <div className="relative aspect-square overflow-hidden col-span-2">
                  <Image src={listingData.images.gallery[4].url} alt="Camera matrimoniale" fill className="object-cover" sizes="50vw" />
                </div>
              </div>
            </div>

            <div className="text-sand">
              <p className="text-xs font-medium tracking-widest uppercase text-sand/50 mb-4">{t({ it: 'La Casa', en: 'The Villa', ro: 'Casa' })}</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-sand mb-6">
                {t({ it: 'Pensata per vivere lentamente', en: 'Designed for slow living', ro: 'Concepută pentru a trăi lent' })}
              </h2>
              <div className="w-12 h-px bg-sunset mb-8" />
              <HomeAboutText />
              <div className="flex flex-wrap gap-4">
                <Link href="/villa" className="inline-flex items-center justify-center px-6 py-3 bg-white text-ocean text-xs font-medium tracking-widest uppercase hover:bg-sand transition-colors duration-200">
                  {t({ it: 'Scopri la casa', en: 'Discover the villa', ro: 'Descoperă casa' })}
                </Link>
                <Link href="/amenities" className="inline-flex items-center justify-center px-6 py-3 border border-sand/30 text-sand text-xs font-medium tracking-widest uppercase hover:border-sand hover:bg-sand/10 transition-colors duration-200">
                  {t({ it: 'Tutti i servizi', en: 'All amenities', ro: 'Toate facilitățile' })}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Cosa è incluso', en: "What's included", ro: 'Ce este inclus' })}</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean mb-6">{t({ it: 'Tutto quello che ti serve', en: 'Everything you need', ro: 'Tot ce ai nevoie' })}</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed mb-8">
                {t({ it: 'Casa Laura è dotata di tutto il necessario per una vacanza perfetta: WiFi gratuito, aria condizionata, cucina completamente attrezzata, terrazza coperta, lenzuola e asciugamani inclusi.', en: 'Casa Laura has everything you need for a perfect holiday: free WiFi, air conditioning, fully equipped kitchen, covered terrace, sheets and towels included.', ro: 'Casa Laura are tot ce îți trebuie pentru o vacanță perfectă: WiFi gratuit, aer condiționat, bucătărie complet utilată, terasă acoperită, lenjerie și prosoape incluse.' })}
              </p>
              <Link href="/amenities" className="btn-primary">
                {t({ it: 'Tutti i servizi', en: 'All amenities', ro: 'Toate facilitățile' })}
              </Link>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {listingData.amenities.slice(0, 9).map((amenity) => (
                  <div key={amenity.id} className="flex items-center gap-3 py-3 px-4 bg-white border border-sand-dark">
                    <span className="text-sunset text-xs">✓</span>
                    <span className="text-sm text-ocean">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-sand-dark py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-3">{t({ it: 'Recensioni degli ospiti', en: 'Guest reviews', ro: 'Recenziile oaspeților' })}</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean">
                {t({ it: 'Cosa dicono i nostri ospiti', en: 'What our guests say', ro: 'Ce spun oaspeții noștri' })}
              </h2>
              <div className="flex items-center gap-3 mt-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sunset">★</span>
                  ))}
                </div>
                <span className="font-medium text-ocean">{listingData.host.rating}</span>
                <span className="text-stone text-sm">· {listingData.host.reviewCount} {t({ it: 'recensioni', en: 'reviews', ro: 'recenzii' })}</span>
              </div>
            </div>
          </div>

          <ReviewCards reviews={listingData.reviews} limit={6} />

          <div className="mt-10 text-center">
            <a href={listingData.airbnbUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {t({ it: 'Leggi tutte le recensioni su Airbnb', en: 'Read all reviews on Airbnb', ro: 'Citește toate recenziile pe Airbnb' })}
            </a>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Il tuo host', en: 'Your host', ro: 'Gazda ta' })}</p>
              <h2 className="font-serif text-2xl sm:text-display-md text-ocean mb-6">{t({ it: 'Chi siamo', en: 'About us', ro: 'Despre noi' })}</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed">
                {t({ it: 'Benvenuti a Casa Laura! Siamo sempre disponibili per consigli su spiagge, ristoranti, gite in barca e tutto ciò che rende speciale una vacanza a Porto Taverna. La nostra priorità è che vi sentiate a casa.', en: 'Welcome to Casa Laura! We are always available for advice on beaches, restaurants, boat trips and everything that makes a holiday in Porto Taverna special. Our priority is that you feel at home.', ro: 'Bine ați venit la Casa Laura! Suntem mereu disponibili pentru sfaturi despre plaje, restaurante, excursii cu barca și tot ce face specială o vacanță la Porto Taverna. Prioritatea noastră este să vă simțiți ca acasă.' })}
              </p>
            </div>
            <HostCard />
          </div>
        </div>
      </section>

      {/* Booking Widget */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-serif text-display-sm text-ocean mb-3">{t({ it: 'Verifica disponibilità', en: 'Check availability', ro: 'Verifică disponibilitatea' })}</h2>
              <p className="text-stone text-sm">{t({ it: 'A partire da', en: 'From', ro: 'De la' })} €{listingData.pricing.basePrice}/{t({ it: 'notte', en: 'night', ro: 'noapte' })} · {t({ it: 'minimo', en: 'minimum', ro: 'minim' })} {listingData.pricing.minimumNights} {t({ it: 'notti', en: 'nights', ro: 'nopți' })}</p>
            </div>
            <BookingWidget variant="inline" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  )
}
