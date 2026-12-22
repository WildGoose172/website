import { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { withConsentManifest } from 'c15t/next/build'
import { redirectsQuery } from '@/sanity/queries'
import { client } from '@/sanity/client'

const studioUrl = process.env.NEXT_PUBLIC_SANITY_STUDIO_URL
const frameAncestors = [
  "'self'",
  'https://www.sanity.io',
  ...(studioUrl ? [new URL(studioUrl).origin] : []),
].join(' ')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Content-Security-Policy',
    value: `frame-ancestors ${frameAncestors}; object-src 'none'; base-uri 'self'`,
  },
]

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET}/**`,
      },
    ],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  async redirects() {
    const redirects = await client.fetch(redirectsQuery)

    return redirects.filter(
      (
        redirect,
      ): redirect is {
        source: string
        destination: string
        permanent: boolean
      } =>
        redirect.source !== null &&
        redirect.destination !== null &&
        redirect.permanent !== null,
    )
  },
}

const withNextIntl = createNextIntlPlugin()
export default withConsentManifest(withNextIntl(nextConfig))
