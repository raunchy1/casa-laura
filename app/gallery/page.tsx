'use client'

import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'
import { useLanguage } from '@/contexts/LanguageContext'

export default function GalleryPage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Fotografie', en: 'Photos', ro: 'Fotografii' })}</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">{t({ it: 'Galleria', en: 'Gallery', ro: 'Galerie' })}</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            {t({ it: 'Ogni angolo di Casa Laura è curato nei dettagli. Sfoglia la galleria per scoprire la terrazza coperta, le camere e le viste sulle colline che ti aspettano.', en: 'Every corner of Casa Laura is carefully curated. Browse the gallery to discover the covered terrace, the bedrooms and the hill views that await you.', ro: 'Fiecare colț al Casei Laura este îngrijit în detalii. Răsfoiește galeria pentru a descoperi terasa acoperită, dormitoarele și priveliștile spre dealuri care te așteaptă.' })}
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container-luxury">
          <Gallery images={listingData.images.gallery} variant="masonry" />
        </div>
      </section>

      <CTASection
        title={t({ it: 'Vuoi vederla di persona?', en: 'Want to see it in person?', ro: 'Vrei să o vezi în persoană?' })}
        subtitle={t({ it: 'Prenota il tuo soggiorno e vivi Casa Laura in prima persona.', en: 'Book your stay and experience Casa Laura first-hand.', ro: 'Rezervă-ți sejurul și trăiește Casa Laura pe viu.' })}
      />
    </>
  )
}
