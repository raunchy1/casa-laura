import type { Metadata } from 'next'
import Gallery from '@/components/Gallery'
import CTASection from '@/components/CTASection'
import listingData from '@/data/listingData.json'

export const metadata: Metadata = {
  title: 'Galleria',
  description: 'Esplora le foto di Casa Laura — terrazza coperta, camere, soggiorno e vista sulle colline sarde a Porto Taverna.',
}

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">Fotografie</p>
          <h1 className="font-serif text-display-lg text-ocean mb-4">Galleria</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            Ogni angolo di Casa Laura è curato nei dettagli. Sfoglia la galleria per scoprire la terrazza coperta, le camere e le viste sulle colline che ti aspettano.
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
        title="Vuoi vederla di persona?"
        subtitle="Prenota il tuo soggiorno e vivi Casa Laura in prima persona."
      />
    </>
  )
}
