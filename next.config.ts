import type { NextConfig } from "next";
import withBundleAnalyzer from '@next/bundle-analyzer';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cachear imágenes procesadas 30 días — evita reprocesar PNGs pesados en cada cold start
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  // Forzar compilación ES2017+ — elimina polyfills innecesarios
  // para Array.at, Array.flat, Object.fromEntries, etc.
  // Ahorro estimado: 26 KiB según Lighthouse
  transpilePackages: [],
  // Redirecciones SEO
  async redirects() {
    return [
      // Consolidación dominio: www → sin-www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.valentinproteccionintegral.com' }],
        destination: 'https://valentinproteccionintegral.com/:path*',
        permanent: true,
      },
      // Redirección explícita de /sobre-mi a /sobre-nosotros (301 permanente)
      {
        source: '/sobre-mi',
        destination: '/sobre-nosotros',
        permanent: true,
      },
      // Redirección de /sobre-mi/ (con slash) a /sobre-nosotros
      {
        source: '/sobre-mi/:path*',
        destination: '/sobre-nosotros/:path*',
        permanent: true,
      },
      // Redirección accidentes individuales al pack combinado
      {
        source: '/seguros/accidentes',
        destination: '/seguros/accidentes-decesos',
        permanent: true,
      },
      // Productos retirados por política de agencia
      { source: '/seguros/negocio', destination: '/seguros', permanent: true },
      { source: '/seguros/proteccion-juridica', destination: '/seguros', permanent: true },
      { source: '/seguros/electrodomesticos', destination: '/seguros', permanent: true },
      { source: '/seguros/accidentes/pyme-autonomos', destination: '/seguros/accidentes-decesos', permanent: true },
      // Consolidación de la página de salud para extranjeros en su destino especializado
      { source: '/seguros/salud/extranjeros', destination: '/seguros/salud-extranjeros', permanent: true },
      // Consolidación de salud senior en la jerarquía de subpáginas de salud
      { source: '/seguros/salud-senior', destination: '/seguros/salud/senior', permanent: true },
      // Consolidación de las landings de salud individuales en sus destinos canónicos
      { source: '/seguros/salud-individual', destination: '/seguros/salud', permanent: true },
      { source: '/seguros/salud-dental', destination: '/seguros/dental', permanent: true },
      // Consolidación ruta autónomos: /para/autonomos → /autonomos (canónica)
      {
        source: '/para/autonomos',
        destination: '/autonomos',
        permanent: true,
      },
      // Fusión landing campaña autónomos → ruta canónica
      {
        source: '/landing/autonomos',
        destination: '/autonomos',
        permanent: true,
      },
      // Consolidación de salud para autónomos en la rama Empresas y Autónomos
      {
        source: '/seguros/salud/autonomos',
        destination: '/empresas/salud',
        permanent: true,
      },
      {
        source: '/en/insurance/health-insurance/self-employed',
        destination: '/en/business/health-insurance',
        permanent: true,
      },
      {
        source: '/seguros/health-insurance-foreigners-spain',
        destination: '/en/insurance/health/foreigners',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/vpi-measurement.html",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'none'; form-action 'none'" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Cachear imágenes optimizadas por Next en CDN 7 días
        source: "/_next/image(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  compiler: {
    // Keep Preview/local diagnostics while removing routine production noise.
    // Errors and warnings remain available in Production for incident diagnosis.
    removeConsole: process.env.VERCEL_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },
  experimental: {
    optimizeCss: true,
    // Next 16.4 rejects webpack-only strict chunking in Turbopack. Keep the
    // default Turbopack strategy and preserve strict ordering for webpack.
    cssChunking: process.env.TURBOPACK ? true : 'strict',
    optimizePackageImports: [
      'framer-motion', 
      'lucide-react'
    ],
  },
};

// Conditionally enable bundle analyzer when ANALYZE=true
const isAnalyze = process.env.ANALYZE === 'true';

const configuredNext = isAnalyze ? withBundleAnalyzer({ enabled: true })(nextConfig) : nextConfig;

export default withNextIntl(configuredNext);
