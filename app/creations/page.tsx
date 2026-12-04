import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, ChevronRight, ImageIcon } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { CtaBand } from '@/components/blocks'
import { ProductGallery } from '@/components/product-gallery'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/contact'
import { hasCreations, visibleCreations, type Creation } from '@/lib/creations'

export const metadata: Metadata = {
  alternates: { canonical: '/creations' },
  title: 'Créations TRM : produits conçus dans notre atelier | Technique Résistances Maroc',
  description:
    'Des produits imaginés, conçus et fabriqués par Technique Résistances Maroc dans son atelier de Tit Mellil, Casablanca. Découvrez nos créations.',
}

const quoteHref = (c: Creation) =>
  `/contact?${new URLSearchParams({ message: `Je suis intéressé par votre création : ${c.name}.\n\nMon besoin : ` }).toString()}#devis`

const whatsappHref = (c: Creation) =>
  `${contact.whatsappHref.split('?')[0]}?text=${encodeURIComponent(`Bonjour, je souhaite en savoir plus sur votre création : ${c.name}.`)}`

function Visual({ creation }: { creation: Creation }) {
  if (creation.photos.length > 0) return <ProductGallery photos={creation.photos} title={creation.name} />
  return (
    <div className="creation-empty">
      <ImageIcon size={28} strokeWidth={1.6} />
      <span>Photos à venir</span>
    </div>
  )
}

export default function CreationsPage() {
  if (!hasCreations) notFound()

  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>
        <section className="creations-intro">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d’Ariane">
              <Link href="/">Accueil</Link>
              <ChevronRight size={15} />
              <span>Créations TRM</span>
            </nav>
            <h1>Nos créations, <span>conçues dans notre atelier</span></h1>
            <p>
              Au-delà des pièces sur mesure, notre équipe imagine et développe ses propres produits,
              nés des besoins de nos clients. Conçus, fabriqués et testés à Tit Mellil.
            </p>
            <ol className="creations-index">
              {visibleCreations.map((c, i) => (
                <li key={c.slug}>
                  <a href={`#${c.slug}`}><small>{String(i + 1).padStart(2, '0')}</small> {c.name}</a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {visibleCreations.map((c, i) => (
          <section key={c.slug} id={c.slug} className={`section creation${i % 2 ? ' section-alt creation-flip' : ''}`}>
            <div className="container creation-grid">
              <div className="creation-visual"><Visual creation={c} /></div>
              <div className="creation-body">
                <span className="kicker">Création TRM {String(i + 1).padStart(2, '0')}</span>
                <h2>{c.name}</h2>
                <p className="creation-tagline">{c.tagline}</p>
                <dl className="fact-list">
                  <div><dt>Le besoin</dt><dd>{c.need}</dd></div>
                  <div><dt>Notre idée</dt><dd>{c.idea}</dd></div>
                </dl>
                <ul className="creation-points">
                  {c.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <ul className="product-tags" aria-label="Secteurs">
                  {c.sectors.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="creation-actions">
                  <Link className="btn btn-red" href={quoteHref(c)}>Demander un devis <ArrowRight size={18} /></Link>
                  <a className="btn btn-whatsapp" href={whatsappHref(c)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={20} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        ))}

        <CtaBand
          title="Une idée de produit pour votre activité ?"
          text="Parlez-nous de votre besoin : nous pouvons le concevoir et le fabriquer avec vous."
        />
      </main>
      <SiteFooter />
    </>
  )
}
