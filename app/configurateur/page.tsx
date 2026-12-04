import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { CtaBand } from '@/components/blocks'
import { Configurator } from '@/components/configurator'
import { configFromParams } from '@/lib/configurator'

export const metadata: Metadata = {
  alternates: { canonical: '/configurateur' },
  title: 'Configurateur de résistance chauffante en ligne | Technique Résistances Maroc',
  description:
    'Configurez votre résistance chauffante : cartouche, collier, thermoplongeur, blindée ou silicone. Plan coté en direct et devis sous 48h, Casablanca.',
}

export default async function ConfiguratorPage({ searchParams }: PageProps<'/configurateur'>) {
  const initial = configFromParams(await searchParams)

  return (
    <>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>
        <section className="cfg-section">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d’Ariane">
              <Link href="/">Accueil</Link>
              <ChevronRight size={15} />
              <span>Configurateur</span>
            </nav>
            <div className="cfg-intro">
              <h1>Configurez <span>votre résistance</span></h1>
              <p>
                Choisissez le type, entrez vos dimensions et votre puissance : le plan se dessine en direct.
                Envoyez-le ensuite en un clic, notre atelier vous répond sous 48h ouvrées.
              </p>
            </div>
            <Configurator initial={initial} />
          </div>
        </section>
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
