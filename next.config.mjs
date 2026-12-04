/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images are resized and converted (AVIF/WebP) per device. Stock photos come from Unsplash
    // until the client's own workshop photos replace them.
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' }],
  },
  // The "Sur mesure" page was replaced by the online configurator: old links and Google results
  // land on the configurator instead of a 404.
  async redirects() {
    return [{ source: '/sur-mesure', destination: '/configurateur', permanent: true }]
  },
}

export default nextConfig
