import type { Metadata } from 'next'
import { mainFamilies } from '@/lib/products'
import { FileText, Ruler, Zap } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { AccessoryGrid, CtaBand, PageHeader, ProductGrid } from '@/components/blocks'
import { photos } from '@/lib/catalogue'

export const metadata: Metadata = {
  alternates: { canonical: '/produits' },
  title: 'Produits : colliers, résistances blindées, cartouches | Technique Résistances Maroc',
  description:
    `Colliers mica et céramique, résistances chauffantes, barillets, résistances blindées, isolants, cartouches : ${mainFamilies.length} produits fabriqués à Casablanca.`,
}

const requestInfo = [
  { icon: Ruler, title: 'Dimensions', description: 'Diamètre, longueur, forme et type de fixation de l’élément.' },
  { icon: Zap, title: 'Caractéristiques électriques', description: 'Tension d’alimentation (230 V, 400 V…) et puissance souhaitée.' },
  { icon: FileText, title: 'Application', description: 'Ce qui est chauffé (air, eau, huile, moule…), la température et la quantité.' },
]

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>
        <PageHeader
          crumb="Produits"
          title="Nos résistances"
          accent="et articles chauffants"
          description={`${mainFamilies.length} produits, chacun en plusieurs modèles, pour chauffer l’air, les liquides et les surfaces, en standard ou fabriqués sur mesure d’après votre plan.`}
          image={photos.tubular}
        />

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">Catalogue</span>
                <h2>Choisissez votre produit</h2>
              </div>
              <p>
                Chaque élément peut être adapté en dimensions, puissance, tension et type de
                raccordement. Cliquez sur un produit pour demander un devis.
              </p>
            </div>
            <ProductGrid />
          </div>
        </section>

        <section className="section" aria-labelledby="accessoires">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">Également disponibles</span>
                <h2 id="accessoires">Accessoires et consommables</h2>
              </div>
              <p>Pour installer, réguler et entretenir vos équipements chauffants.</p>
            </div>
            <AccessoryGrid />
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-head center">
              <div>
                <span className="kicker">Préparer votre demande</span>
                <h2>Les informations utiles pour un devis rapide</h2>
              </div>
              <p>Pas toutes les réponses ? Une photo de la pièce à remplacer suffit souvent pour commencer.</p>
            </div>
            <div className="info-grid">
              {requestInfo.map(({ icon: Icon, title, description }) => (
                <div className="info-card" key={title}>
                  <Icon size={32} strokeWidth={1.8} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
