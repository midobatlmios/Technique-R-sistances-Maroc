/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise the framework in the response headers ("X-Powered-By: Next.js").
  poweredByHeader: false,
  images: {
    // Images are resized and converted (AVIF/WebP) per device. Stock photos come from Unsplash
    // until the client's own workshop photos replace them.
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' }],
  },
  // The "Sur mesure" page was replaced by the online configurator: old links and Google results
  // land on the configurator instead of a 404.
  // Catalogue reorganised on 2026-12-05 around the client's 7 real products: old family pages point
  // to their new place (most specific rules first).
  async redirects() {
    const moved = [
      ['/produits/colliers-chauffants/colliers-mica', '/produits/colliers-mica'],
      ['/produits/colliers-chauffants/colliers-ceramique', '/produits/colliers-ceramique'],
      ['/produits/colliers-chauffants/colliers-etanches-futs', '/produits/colliers-mica/colliers-etanches-futs'],
      ['/produits/colliers-chauffants', '/produits/colliers-mica'],
      // Thermoplongeurs were briefly models of Résistances blindées (2026-12-05), now their own product again.
      ['/produits/resistances-blindees/thermoplongeurs-bouchon-filete', '/produits/thermoplongeurs/bouchon-filete'],
      ['/produits/resistances-blindees/thermoplongeurs-a-bride', '/produits/thermoplongeurs/a-bride'],
      ['/produits/resistances-blindees/thermoplongeurs-a-poser', '/produits/thermoplongeurs/plongeurs-a-poser'],
      ['/produits/resistances-blindees-ailettes/:path*', '/produits/resistances-blindees/:path*'],
      ['/produits/resistances-formables/:path*', '/produits/resistances-chauffantes/:path*'],
      ['/produits/infrarouge-quartz/:path*', '/produits/resistances-chauffantes/:path*'],
      ['/produits/resistances-silicone/:path*', '/produits/resistances-chauffantes/resistances-silicone'],
      // Isolants models replaced by the client's own (2026-12-05): the old model pages land on the product page.
      ['/produits/matelas-isolation/:path*', '/produits/isolants'],
      // The spray left Isolants to become its own product (2026-12-09).
      ['/produits/isolants/isolant-spray-silicone', '/produits/spray/spray-silicone'],
      ['/produits/isolants/:model(isolants-thermiques|isolants-electriques|matelas-housses|matelas-demontables|housses-sur-mesure|isolants-pieds-rideaux)', '/produits/isolants'],
    ]
    return [
      { source: '/sur-mesure', destination: '/configurateur', permanent: true },
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
    ]
  },
}

export default nextConfig
