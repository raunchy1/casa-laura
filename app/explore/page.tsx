'use client'

import Image from 'next/image'
import ExploreSardinia from '@/components/ExploreSardinia'
import CTASection from '@/components/CTASection'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ExplorePage() {
  const { t } = useLanguage()

  const travelTips = [
    {
      title: t({ it: 'Come arrivare', en: 'Getting there', ro: 'Cum să ajungi' }),
      text: t({ it: 'Aeroporto di Olbia Costa Smeralda (OLB), circa 14 km dalla casa. Noleggio auto consigliato per massima libertà.', en: 'Olbia Costa Smeralda Airport (OLB), about 14 km from the house. Car rental recommended for maximum freedom.', ro: 'Aeroportul Olbia Costa Smeralda (OLB), circa 14 km de casă. Închirierea unei mașini este recomandată pentru libertate maximă.' }),
    },
    {
      title: t({ it: 'Periodo migliore', en: 'Best time to visit', ro: 'Cea mai bună perioadă' }),
      text: t({ it: "Maggio–Giugno e Settembre–Ottobre: clima perfetto, meno folla e prezzi più bassi. Luglio–Agosto è l'alta stagione.", en: "May–June and September–October: perfect weather, fewer crowds and lower prices. July–August is peak season.", ro: "Mai–Iunie și Septembrie–Octombrie: vreme perfectă, mai puțini turiști și prețuri mai mici. Iulie–August este sezonul de vârf." }),
    },
    {
      title: t({ it: 'Spostarsi', en: 'Getting around', ro: 'Deplasare' }),
      text: t({ it: 'A piedi per la spiaggia e i servizi, in auto per esplorare la costa. Noleggio gommoni in loco per le gite in mare.', en: 'Walk to the beach and local services, drive to explore the coast. Inflatable boat rental on site for sea trips.', ro: 'Pe jos până la plajă și servicii, cu mașina pentru a explora coasta. Închiriere bărci gonflabile la fața locului pentru excursii pe mare.' }),
    },
    {
      title: t({ it: 'Valuta locale', en: 'Local currency', ro: 'Moneda locală' }),
      text: t({ it: 'Euro (€). Carte accettate ovunque, ma tieni qualche contante per i mercatini e i chioschi in spiaggia.', en: 'Euro (€). Cards accepted everywhere, but keep some cash for markets and beach kiosks.', ro: 'Euro (€). Cardurile sunt acceptate peste tot, dar păstrează ceva numerar pentru piețe și chioșcuri de plajă.' }),
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/lu-impostu-san-teodoro-puntaldia-veduta-aerea425718108.jpg.webp"
            alt="Lu Impostu San Teodoro"
            fill priority className="object-cover object-center" sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 container-luxury pb-16">
          <p className="text-xs font-medium tracking-widest uppercase text-white/70 mb-3">{t({ it: 'La tua destinazione', en: 'Your destination', ro: 'Destinația ta' })}</p>
          <h1 className="font-serif text-2xl sm:text-display-lg lg:text-display-xl text-white">{t({ it: 'Esplora la Sardegna', en: 'Explore Sardinia', ro: 'Explorează Sardinia' })}</h1>
          <p className="text-white/80 text-lg mt-2 max-w-lg">
            {t({ it: 'Porto Taverna e dintorni — spiagge, gite in barca, mare cristallino e natura selvaggia.', en: 'Porto Taverna and surroundings — beaches, boat trips, crystal clear sea and wild nature.', ro: 'Porto Taverna și împrejurimi — plaje, excursii cu barca, mare cristalină și natură sălbatică.' })}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <p className="text-stone leading-relaxed text-base">
              {t({ it: "La Sardegna non è solo una destinazione — è uno stato d'animo. Porto Taverna offre alcune delle coste più spettacolari d'Europa, una cultura locale autentica, cucina genuina e un ritmo di vita davvero rigenerante. Casa Laura è al centro di tutto: spiagge di sabbia bianca, l'isola di Tavolara, gite in barca e una natura incontaminata — tutto a portata di mano.", en: "Sardinia is not just a destination — it's a state of mind. Porto Taverna offers some of Europe's most spectacular coastlines, authentic local culture, genuine cuisine and a truly rejuvenating pace of life. Casa Laura is at the heart of it all: white sand beaches, Tavolara island, boat trips and unspoilt nature — all within easy reach.", ro: "Sardinia nu este doar o destinație — este o stare de spirit. Porto Taverna oferă unele dintre cele mai spectaculoase coaste din Europa, cultură locală autentică, bucătărie genuină și un ritm de viață cu adevărat revigorant. Casa Laura este în centrul tuturor: plaje cu nisip alb, insula Tavolara, excursii cu barca și natură neafectată — totul la îndemână." })}
            </p>
          </div>
        </div>
      </section>

      {/* Explore Content */}
      <section className="py-24 lg:py-32">
        <div className="container-luxury">
          <ExploreSardinia />
        </div>
      </section>

      {/* Travel Tips */}
      <section className="bg-ocean py-16">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {travelTips.map(({ title, text }) => (
              <div key={title}>
                <div className="w-8 h-px bg-sunset mb-4" />
                <h3 className="font-medium text-sand text-sm mb-3">{title}</h3>
                <p className="text-sand/60 text-xs leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={t({ it: 'La tua avventura sarda inizia qui', en: 'Your Sardinian adventure starts here', ro: 'Aventura ta sardiniană începe aici' })}
        subtitle={t({ it: 'Prenota Casa Laura e fai di Porto Taverna la tua base.', en: 'Book Casa Laura and make Porto Taverna your base.', ro: 'Rezervă Casa Laura și fă din Porto Taverna baza ta.' })}
      />
    </>
  )
}
