import type { Metadata } from 'next'
import { Mail, MapPin, Phone, Smartphone } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { PageHeader } from '@/components/blocks'
import { MapSection } from '@/components/map-section'
import { QuoteForm } from '@/components/quote-form'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact, publicEmail } from '@/lib/contact'
import { photos } from '@/lib/catalogue'
import { getProduct } from '@/lib/products'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact et devis | Technique Résistances Maroc, Tit Mellil',
  description:
    'Demandez un devis pour votre résistance chauffante ou machine industrielle. Téléphone, WhatsApp et formulaire. Tit Mellil, Casablanca.',
}

export default async function ContactPage({ searchParams }: PageProps<'/contact'>) {
  const params = await searchParams
  const text = (key: string, max: number) => (typeof params[key] === 'string' ? (params[key] as string).slice(0, max) : undefined)
  const produit = text('produit', 80)
  const defaultProduct = produit ? getProduct(produit)?.title : undefined
  // Values sent by the online configurator (/configurateur).
  const prefill = {
    dimensions: text('dimensions', 160),
    tension: text('tension', 60),
    puissance: text('puissance', 60),
    quantite: text('quantite', 8),
    message: text('message', 2000),
  }

  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>
        <PageHeader
          crumb="Contact"
          title="Demande de"
          accent="devis gratuit"
          description="Décrivez votre besoin ou joignez un plan : notre équipe vous répond sous 48h ouvrées."
          image={photos.coil}
        />

        <section className="section section-alt">
          <div className="container contact-layout">
            <aside className="contact-card">
              <h2>Nous joindre</h2>
              <p>Une question rapide ? Appelez-nous ou écrivez-nous sur WhatsApp.</p>
              <div className="contact-line">
                <span><Phone size={20} /></span>
                <div><small>Téléphone fixe</small><a href={contact.phoneHref}>{contact.phoneDisplay}</a></div>
              </div>
              <div className="contact-line">
                <span><Smartphone size={20} /></span>
                <div><small>Mobile</small><a href={contact.mobileHref}>{contact.mobileDisplay}</a></div>
              </div>
              {publicEmail && (
                <div className="contact-line">
                  <span><Mail size={20} /></span>
                  <div><small>Email</small><a href={`mailto:${publicEmail}`}>{publicEmail}</a></div>
                </div>
              )}
              <div className="contact-line">
                <span><MapPin size={20} /></span>
                <div><small>Atelier</small><a href={contact.mapsHref} target="_blank" rel="noreferrer">{contact.address}, Maroc</a></div>
              </div>
              <a className="btn btn-whatsapp" href={contact.whatsappHref} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} /> Écrire sur WhatsApp
              </a>
            </aside>
            <div id="devis" className="contact-form-anchor"><QuoteForm defaultProduct={defaultProduct} prefill={prefill} /></div>
          </div>
        </section>

        <MapSection />
      </main>
      <SiteFooter />
    </>
  )
}
