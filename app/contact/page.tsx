'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Check } from 'lucide-react'
import listingData from '@/data/listingData.json'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ContactPage() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t({ it: 'Campo obbligatorio', en: 'Required field', ro: 'Câmp obligatoriu' })
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) errs.email = t({ it: 'Email valida richiesta', en: 'Valid email required', ro: 'Email valid necesar' })
    if (!form.message.trim()) errs.message = t({ it: 'Campo obbligatorio', en: 'Required field', ro: 'Câmp obligatoriu' })
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white border-b border-sand-dark">
        <div className="container-luxury">
          <p className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Scrivici', en: 'Contact us', ro: 'Contactează-ne' })}</p>
          <h1 className="font-serif text-2xl sm:text-display-lg text-ocean mb-4">{t({ it: 'Contatti', en: 'Contact', ro: 'Contact' })}</h1>
          <p className="text-stone max-w-lg text-sm leading-relaxed">
            {t({ it: 'Hai domande su Casa Laura o vuoi organizzare una prenotazione? Siamo felici di sentirti.', en: 'Have questions about Casa Laura or want to arrange a booking? We are happy to hear from you.', ro: 'Ai întrebări despre Casa Laura sau vrei să organizezi o rezervare? Suntem bucuroși să te auzim.' })}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-medium tracking-widest uppercase text-stone mb-4">{t({ it: 'Informazioni di contatto', en: 'Contact information', ro: 'Informații de contact' })}</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Email</p>
                        <a href="mailto:hello@casalaura.it" className="text-sm text-ocean hover:text-sunset transition-colors">
                          hello@casalaura.it
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">{t({ it: 'Telefono / WhatsApp', en: 'Phone / WhatsApp', ro: 'Telefon / WhatsApp' })}</p>
                        <a href="tel:+39012345678" className="text-sm text-ocean hover:text-sunset transition-colors">
                          +39 012 345 678
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">Location</p>
                        <p className="text-sm text-ocean">{listingData.location.city}, {listingData.location.region}, {listingData.location.country}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={16} className="text-sunset mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone mb-0.5">{t({ it: 'Tempo di risposta', en: 'Response time', ro: 'Timp de răspuns' })}</p>
                        <p className="text-sm text-ocean">{t(listingData.host.responseTime)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Host Card */}
                <div className="border border-sand-dark p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-ocean flex items-center justify-center flex-shrink-0">
                      <span className="font-serif text-lg text-sand">{listingData.host.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-ocean text-sm">{listingData.host.name}</p>
                      <p className="text-xs text-stone">{t({ it: 'Il tuo host · Superhost', en: 'Your host · Superhost', ro: 'Gazda ta · Superhost' })}</p>
                    </div>
                  </div>
                  <p className="text-xs text-stone leading-relaxed">
                    {t({ it: 'Parla', en: 'Speaks', ro: 'Vorbește' })} {listingData.host.languages.join(', ')}
                  </p>
                </div>

                {/* Airbnb Link */}
                <div className="border border-sand-dark p-5 text-center">
                  <p className="text-xs text-stone mb-3">{t({ it: 'Pronto a prenotare?', en: 'Ready to book?', ro: 'Gata să rezervi?' })}</p>
                  <a
                    href={listingData.airbnbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium tracking-widest uppercase text-ocean hover:text-sunset transition-colors"
                  >
                    {t({ it: 'Prenota su Airbnb →', en: 'Book on Airbnb →', ro: 'Rezervă pe Airbnb →' })}
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white border border-sand-dark p-12 text-center">
                  <div className="w-14 h-14 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Check size={24} className="text-ocean" />
                  </div>
                  <h3 className="font-serif text-2xl text-ocean mb-3">{t({ it: 'Messaggio inviato!', en: 'Message sent!', ro: 'Mesaj trimis!' })}</h3>
                  <p className="text-stone text-sm">
                    {t({ it: `Grazie, ${form.name.split(' ')[0]}. Ti risponderemo`, en: `Thank you, ${form.name.split(' ')[0]}. We will reply`, ro: `Mulțumim, ${form.name.split(' ')[0]}. Îți vom răspunde` })} {t(listingData.host.responseTime)}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-sand-dark p-8 space-y-6">
                  <h2 className="font-serif text-2xl text-ocean mb-2">{t({ it: 'Invia un messaggio', en: 'Send a message', ro: 'Trimite un mesaj' })}</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">{t({ it: 'Il tuo nome *', en: 'Your name *', ro: 'Numele tău *' })}</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                        className="input-luxury"
                        placeholder="Sophie Laurent"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                        className="input-luxury"
                        placeholder="sophie@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">{t({ it: 'Oggetto', en: 'Subject', ro: 'Subiect' })}</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))}
                      className="input-luxury"
                    >
                      <option value="">{t({ it: 'Seleziona un argomento', en: 'Select a topic', ro: 'Selectează un subiect' })}</option>
                      <option value="booking">{t({ it: 'Richiesta prenotazione', en: 'Booking request', ro: 'Cerere rezervare' })}</option>
                      <option value="dates">{t({ it: 'Disponibilità date', en: 'Date availability', ro: 'Disponibilitate date' })}</option>
                      <option value="info">{t({ it: 'Informazioni sulla casa', en: 'House information', ro: 'Informații despre casă' })}</option>
                      <option value="arrival">{t({ it: 'Dettagli arrivo', en: 'Arrival details', ro: 'Detalii sosire' })}</option>
                      <option value="other">{t({ it: 'Altro', en: 'Other', ro: 'Altele' })}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium tracking-widest uppercase text-stone block mb-2">{t({ it: 'Messaggio *', en: 'Message *', ro: 'Mesaj *' })}</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                      className="input-luxury resize-none"
                      rows={6}
                      placeholder={t({ it: 'Raccontaci del tuo soggiorno, fai domande, o semplicemente salutaci...', en: 'Tell us about your stay, ask questions, or just say hello...', ro: 'Spune-ne despre șederea ta, pune întrebări, sau pur și simplu salută...' })}
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-4">
                    {t({ it: 'Invia messaggio', en: 'Send message', ro: 'Trimite mesaj' })}
                  </button>

                  <p className="text-xs text-stone text-center">
                    {t({ it: 'Di solito rispondiamo', en: 'We usually reply', ro: 'De obicei răspundem' })} {t(listingData.host.responseTime)}. {t({ it: 'Per urgenze, chiama o scrivi su WhatsApp.', en: 'For urgent matters, call or message on WhatsApp.', ro: 'Pentru urgențe, sună sau scrie pe WhatsApp.' })}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
