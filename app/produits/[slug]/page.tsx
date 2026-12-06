import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ChevronRight, ClipboardList, Plus } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { CtaBand, ProductCard, TypeCard } from '@/components/blocks'
import { ProductArt } from '@/components/product-art'
import { configDefs } from '@/lib/configurator'
import { ProductGallery } from '@/components/product-gallery'
import { getProductPhotos } from '@/lib/product-photos'
import { QuoteForm } from '@/components/quote-form'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/contact'
import { getProduct, mainFamilies, productFamilies } from '@/lib/products'
import { siteUrl } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return productFamilies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<'/produits/[slug]'>): Promise<Metadata> {
  const product = getProduct((await params).slug)
  if (!product) return {}
  return {
    title: `${product.title} sur mesure à Casablanca | Technique Résistances Maroc`,
    description: product.seo,
    alternates: { canonical: `/produits/${product.slug}` },
  }
}

export default async function ProductPage({ params }: PageProps<'/produits/[slug]'>) {
  const product = getProduct((await params).slug)
  if (!product) notFound()

  const index = mainFamilies.indexOf(product)
  const label = index >= 0 ? `Produit ${String(index + 1).padStart(2, '0')}` : 'Accessoires'
  const photos = getProductPhotos(product.slug)
  const configurable = configDefs.find((d) => d.productSlug === product.slug)
  const related = product.related.map(getProduct).filter((p) => p !== undefined)
  const whatsappHref = `${contact.whatsappHref.split('?')[0]}?text=${encodeURIComponent(
    `Bonjour, je souhaite un devis pour : ${product.title}.`,
  )}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Produits', item: `${siteUrl}/produits` },
        { '@type': 'ListItem', position: 3, name: product.title, item: `${siteUrl}/produits/${product.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: product.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]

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
              <span>{product.title}</span>
            </nav>
            <div className="product-hero-grid">
              <div>
                <span className="kicker">{label} · {index >= 0 ? 'Fabrication sur mesure' : 'Fourniture'}</span>
                <h1>{product.title}</h1>
                <p className="product-hero-intro">{product.intro}</p>
                <ul className="product-tags product-hero-tags">
                  {product.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="hero-actions">
                  <a className="btn btn-red" href="#devis">Demander un devis <ArrowRight size={18} /></a>
                  <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={20} /> WhatsApp
                  </a>
                </div>
                {configurable && (
                  <Link className="link-arrow product-config-link" href={`/configurateur?type=${configurable.type}`}>
                    Configurer cette résistance en ligne <ArrowRight size={16} />
                  </Link>
                )}
              </div>
              {photos.length > 0 ? (
                <ProductGallery photos={photos} art={product.art} title={product.title} />
              ) : (
                <div className="product-hero-art">
                  <ProductArt name={product.art} />
                  <span>Illustration · photo du produit à venir</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {product.variants.length > 0 && (
        <section className="section product-types" aria-labelledby="modeles">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">{product.variants.length} modèle{product.variants.length > 1 ? 's' : ''}</span>
                <h2 id="modeles">Choisissez votre modèle</h2>
              </div>
              <p>Chaque modèle est fabriqué sur mesure. Ouvrez sa fiche pour demander un devis.</p>
            </div>
            <div className="product-grid product-grid-3">
              {product.variants.map((type) => <TypeCard family={product} type={type} key={type.slug} />)}
            </div>
          </div>
        </section>
        )}

        <section className="section section-alt">
          <div className="container product-details">
            <div className="datasheet">
              <div className="datasheet-head">
                <h2>Fiche technique</h2>
                <span>{index >= 0 ? `${label} / ${String(mainFamilies.length).padStart(2, '0')}` : label}</span>
              </div>
              <table>
                <tbody>
                  <tr>
                    <th scope="row">Désignation</th>
                    <td>{product.title}</td>
                  </tr>
                  {product.variants.length > 0 && <tr>
                    <th scope="row">Modèles</th>
                    <td>
                      <dl className="datasheet-models">
                        {product.variants.map(({ slug, name, text }) => (
                          <div key={slug}>
                            <dt><Link href={`/produits/${product.slug}/${slug}`}>{name}</Link></dt>
                            <dd>{text}</dd>
                          </div>
                        ))}
                      </dl>
                    </td>
                  </tr>}
                  <tr>
                    <th scope="row">Exécutions</th>
                    <td>{product.tags.join(' · ')}</td>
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
                    <td><ul className="datasheet-list">{product.applications.map((a) => <li key={a}>{a}</li>)}</ul></td>
                  </tr>
                  <tr>
                    <th scope="row">Secteurs</th>
                    <td>{product.sectors.join(' · ')}</td>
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
                {product.quoteInfo.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>Vous n’avez pas toutes les informations ? Une photo de la pièce suffit pour commencer.</p>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="container product-faq-quote">
            <div>
              <span className="kicker">Questions fréquentes</span>
              <h2>Vous vous demandez peut-être…</h2>
              <div className="faq">
                {product.faq.map(({ q, a }) => (
                  <details key={q}>
                    <summary>{q}<Plus size={20} /></summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div id="devis">
              <QuoteForm defaultProduct={product.title} />
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">À voir aussi</span>
                <h2>Produits associés</h2>
              </div>
              <p>
                <Link className="link-arrow" href="/produits">Voir tout le catalogue <ArrowRight size={16} /></Link>
              </p>
            </div>
            <div className="product-grid product-grid-3">
              {related.map((p) => <ProductCard product={p} key={p.slug} />)}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
