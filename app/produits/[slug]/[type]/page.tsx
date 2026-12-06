import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ChevronRight, ClipboardList } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { CtaBand, TypeCard } from '@/components/blocks'
import { ProductArt } from '@/components/product-art'
import { ProductGallery } from '@/components/product-gallery'
import { QuoteForm } from '@/components/quote-form'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { configDefs } from '@/lib/configurator'
import { contact } from '@/lib/contact'
import { getTypePhotos } from '@/lib/product-photos'
import { getProductType, productFamilies } from '@/lib/products'
import { siteUrl } from '@/lib/site'

// One page per product type, e.g. /produits/colliers-chauffants/colliers-mica.
// Types are listed in lib/products.ts (`variants` of each family).

export const dynamicParams = false

export function generateStaticParams() {
  return productFamilies.flatMap((family) =>
    family.variants.map((type) => ({ slug: family.slug, type: type.slug })),
  )
}

export async function generateMetadata({ params }: PageProps<'/produits/[slug]/[type]'>): Promise<Metadata> {
  const { slug, type } = await params
  const found = getProductType(slug, type)
  if (!found) return {}
  const { family, type: t } = found
  return {
    title: `${t.name} · ${family.title} sur mesure à Casablanca | Technique Résistances Maroc`,
    description: `${t.name} (${family.title.toLowerCase()}) fabriqués sur mesure par TRM à Casablanca. ${t.text} Devis gratuit.`,
    alternates: { canonical: `/produits/${family.slug}/${t.slug}` },
  }
}

export default async function ProductTypePage({ params }: PageProps<'/produits/[slug]/[type]'>) {
  const { slug, type: typeSlug } = await params
  const found = getProductType(slug, typeSlug)
  if (!found) notFound()
  const { family, type } = found

  const index = family.variants.indexOf(type)
  const photos = getTypePhotos(family.slug, type.slug)
  const others = family.variants.filter((v) => v !== type)
  const configurable = configDefs.find((d) => d.productSlug === family.slug)
  const label = `${family.title} · ${type.name}`
  const whatsappHref = `${contact.whatsappHref.split('?')[0]}?text=${encodeURIComponent(
    `Bonjour, je souhaite un devis pour : ${label}.`,
  )}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Produits', item: `${siteUrl}/produits` },
      { '@type': 'ListItem', position: 3, name: family.title, item: `${siteUrl}/produits/${family.slug}` },
      { '@type': 'ListItem', position: 4, name: type.name, item: `${siteUrl}/produits/${family.slug}/${type.slug}` },
    ],
  }

  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="product-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d’Ariane">
              <Link href="/">Accueil</Link>
              <ChevronRight size={15} />
              <Link href="/produits">Produits</Link>
              <ChevronRight size={15} />
              <Link href={`/produits/${family.slug}`}>{family.title}</Link>
              <ChevronRight size={15} />
              <span>{type.name}</span>
            </nav>
            <div className="product-hero-grid">
              <div>
                <span className="kicker">
                  {family.title} · Modèle {String(index + 1).padStart(2, '0')} / {String(family.variants.length).padStart(2, '0')}
                </span>
                <h1>{type.name}</h1>
                <p className="product-hero-intro">{type.text}</p>
                <div className="hero-actions">
                  <a className="btn btn-red" href="#devis">Demander un devis <ArrowRight size={18} /></a>
                  <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={20} /> WhatsApp
                  </a>
                </div>
                {configurable && (
                  <Link className="link-arrow product-config-link" href={`/configurateur?type=${configurable.type}&m=${type.slug}`}>
                    Configurer cette résistance en ligne <ArrowRight size={16} />
                  </Link>
                )}
              </div>
              {photos.length > 0 ? (
                <ProductGallery photos={photos} art={type.art ?? family.art} title={type.name} />
              ) : (
                <div className="product-hero-art">
                  <ProductArt name={type.art ?? family.art} />
                  <span>Illustration · photo du produit à venir</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container product-details">
            <div className="datasheet">
              <div className="datasheet-head">
                <h2>Fiche technique</h2>
                <span>{family.title}</span>
              </div>
              <table>
                <tbody>
                  <tr>
                    <th scope="row">Désignation</th>
                    <td>{type.name}</td>
                  </tr>
                  <tr>
                    <th scope="row">Famille</th>
                    <td><Link className="datasheet-link" href={`/produits/${family.slug}`}>{family.title}</Link></td>
                  </tr>
                  <tr>
                    <th scope="row">Dimensions, puissance, tension</th>
                    <td>Sur mesure, d’après votre plan ou votre pièce</td>
                  </tr>
                  <tr>
                    <th scope="row">Quantités</th>
                    <td>À l’unité ou en série</td>
                  </tr>
                  <tr>
                    <th scope="row">Applications</th>
                    <td><ul className="datasheet-list">{family.applications.map((a) => <li key={a}>{a}</li>)}</ul></td>
                  </tr>
                  <tr>
                    <th scope="row">Secteurs</th>
                    <td>{family.sectors.join(' · ')}</td>
                  </tr>
                  <tr>
                    <th scope="row">Fabrication</th>
                    <td>Atelier TRM, Tit Mellil (Casablanca)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <aside className="quote-checklist">
              <ClipboardList size={34} />
              <h2>Pour votre devis, indiquez-nous</h2>
              <ul>
                {family.quoteInfo.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>Vous n’avez pas toutes les informations ? Une photo de la pièce suffit pour commencer.</p>
            </aside>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container type-quote">
            <div>
              <span className="kicker">Devis gratuit</span>
              <h2>Demander un devis pour ce modèle</h2>
              <p>
                Décrivez votre besoin ou joignez un plan. Notre équipe technique vous répond avec une proposition
                adaptée.
              </p>
            </div>
            <div id="devis">
              <QuoteForm defaultProduct={family.title} prefill={{ message: `Modèle : ${type.name}\n` }} />
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <span className="kicker">{family.title}</span>
                  <h2>Les autres modèles</h2>
                </div>
                <p>
                  <Link className="link-arrow" href={`/produits/${family.slug}`}>
                    Voir toute la famille <ArrowRight size={16} />
                  </Link>
                </p>
              </div>
              <div className="product-grid product-grid-3">
                {others.map((t) => <TypeCard family={family} type={t} key={t.slug} />)}
              </div>
            </div>
          </section>
        )}

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
