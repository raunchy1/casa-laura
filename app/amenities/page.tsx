'use client'

import Link from 'next/link'
import AmenityGrid from '@/components/AmenityGrid'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'
import { useLanguage } from '@/contexts/LanguageContext'

export default function AmenitiesPage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Cosa è incluso', en: "What's included", ro: 'Ce este inclus' })}</p>
          <h1 className="font-serif text-2xl sm:text-display-lg text-ocean mb-4">{t({ it: 'Servizi', en: 'Amenities', ro: 'Facilități' })}</h1>
          <p className="text-stone max-w-xl text-sm leading-relaxed">
            {t({ it: 'Casa Laura è completamente attrezzata per un soggiorno confortevole e senza pensieri. Dalla terrazza coperta alla macchina del caffè, ogni dettaglio è stato curato.', en: 'Casa Laura is fully equipped for a comfortable and worry-free stay. From the covered terrace to the coffee machine, every detail has been taken care of.', ro: 'Casa Laura este complet utilată pentru un sejur confortabil și fără griji. De la terasa acoperită până la espressor, fiecare detaliu a fost îngrijit.' })}
          </p>
        </div>
      </section>

      {/* Amenity Grid */}
      <section className="py-24">
        <div className="container-luxury">
          <AmenityGrid amenities={listingData.amenities} variant="grid" showAll={true} />
        </div>
      </section>

      {/* House Rules */}
      <section className="bg-white py-16 border-y border-sand-dark">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Regole', en: 'Rules', ro: 'Reguli' })}</p>
              <h2 className="font-serif text-xl sm:text-display-sm text-ocean mb-6">{t({ it: 'Regole della casa', en: 'House rules', ro: 'Regulile casei' })}</h2>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">Check-in / Check-out</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>Check-in: {t({ it: 'dalle 15:00 alle 20:00', en: 'from 3:00 PM to 8:00 PM', ro: 'între 15:00 și 20:00' })}</li>
                  <li>Check-out: {t({ it: 'entro le 11:00', en: 'by 11:00 AM', ro: 'până la 11:00' })}</li>
                  <li>{t({ it: 'Check-in autonomo con cassetta chiavi', en: 'Self check-in with key lockbox', ro: 'Check-in autonom cu cutie de chei' })}</li>
                  <li>{t({ it: 'Check-in anticipato/posticipato su richiesta', en: 'Early/late check-in on request', ro: 'Check-in anticipat/întârziat la cerere' })}</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">{t({ it: 'Durante il soggiorno', en: 'During your stay', ro: 'În timpul sejurului' })}</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>{t({ it: 'Non si fuma in casa', en: 'No smoking indoors', ro: 'Fumatul interzis în interior' })}</li>
                  <li>{t({ it: 'Niente feste o eventi', en: 'No parties or events', ro: 'Fără petreceri sau evenimente' })}</li>
                  <li>{t({ it: 'Animali domestici non ammessi', en: 'No pets allowed', ro: 'Animalele de companie nu sunt permise' })}</li>
                  <li>{t({ it: 'Silenzio: dalle 22:00 alle 08:00', en: 'Quiet hours: 10 PM to 8 AM', ro: 'Liniște: 22:00 - 08:00' })}</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">{t({ it: 'Incluso nel soggiorno', en: 'Included in your stay', ro: 'Inclus în sejur' })}</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>{t({ it: 'Lenzuola e asciugamani', en: 'Bed linen and towels', ro: 'Lenjerie de pat și prosoape' })}</li>
                  <li>{t({ it: 'Pulizie settimanali su richiesta', en: 'Weekly cleaning on request', ro: 'Curățenie săptămânală la cerere' })}</li>
                  <li>{t({ it: 'Culla disponibile su richiesta', en: 'Cot available on request', ro: 'Pătuț disponibil la cerere' })}</li>
                  <li>{t({ it: 'Racchette da tennis su richiesta', en: 'Tennis rackets on request', ro: 'Rachete de tenis la cerere' })}</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-ocean mb-3">{t({ it: 'Cancellazione', en: 'Cancellation', ro: 'Anulare' })}</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>{t({ it: 'Cancellazione flessibile fino a 7 giorni prima', en: 'Flexible cancellation up to 7 days before', ro: 'Anulare flexibilă până la 7 zile înainte' })}</li>
                  <li>{t({ it: 'Rimborso 50% fino a 3 giorni prima', en: '50% refund up to 3 days before', ro: 'Rambursare 50% până la 3 zile înainte' })}</li>
                  <li>{t({ it: "Nessun rimborso entro 3 giorni dall'arrivo", en: 'No refund within 3 days of arrival', ro: 'Fără rambursare în 3 zile de la sosire' })}</li>
                  <li>{t({ it: 'Assicurazione viaggio consigliata', en: 'Travel insurance recommended', ro: 'Asigurare de călătorie recomandată' })}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Prezzi', en: 'Prices', ro: 'Prețuri' })}</p>
              <h2 className="font-serif text-xl sm:text-display-sm text-ocean mb-6">{t({ it: 'Tariffe', en: 'Rates', ro: 'Tarife' })}</h2>
              <div className="divider" />
              <p className="text-stone text-sm leading-relaxed mb-8">
                {t({ it: 'Le tariffe variano in base alla stagione. Tutti i prezzi sono in Euro e includono le pulizie finali. Nessun costo nascosto.', en: 'Rates vary by season. All prices are in Euros and include the final cleaning fee. No hidden costs.', ro: 'Tarifele variază în funcție de sezon. Toate prețurile sunt în Euro și includ curățenia finală. Fără costuri ascunse.' })}
              </p>
              <Link href="/book" className="btn-primary">
                {t({ it: 'Prenota le tue date', en: 'Book your dates', ro: 'Rezervă datele tale' })}
              </Link>
            </div>
            <div className="space-y-4">
              {listingData.pricing.seasonalPricing.map((season) => (
                <div key={season.season} className="flex items-center justify-between py-4 px-6 bg-white border border-sand-dark">
                  <div>
                    <p className="font-medium text-ocean text-sm">{season.season}</p>
                    <p className="text-xs text-stone mt-0.5">
                      {season.months.map(m => new Date(2024, m - 1).toLocaleString('it', { month: 'short' })).join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-ocean">€{season.price}</p>
                    <p className="text-xs text-stone">{t({ it: 'per notte', en: 'per night', ro: 'pe noapte' })}</p>
                  </div>
                </div>
              ))}
              <div className="py-4 px-6 bg-sand-dark border border-sand-dark">
                <div className="flex justify-between text-sm text-stone">
                  <span>{t({ it: 'Pulizie finali', en: 'Cleaning fee', ro: 'Curățenie finală' })}</span>
                  <span>€{listingData.pricing.cleaningFee}</span>
                </div>
                <div className="flex justify-between text-sm text-stone mt-2">
                  <span>{t({ it: 'Spese di servizio', en: 'Service fee', ro: 'Taxă de serviciu' })}</span>
                  <span>€{listingData.pricing.serviceFee}</span>
                </div>
                <div className="flex justify-between text-sm text-ocean font-medium mt-3 pt-3 border-t border-sand">
                  <span>{t({ it: 'Soggiorno minimo', en: 'Minimum stay', ro: 'Sejur minim' })}</span>
                  <span>{listingData.pricing.minimumNights} {t({ it: 'notti', en: 'nights', ro: 'nopți' })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
