import { SITE_URL } from '@/lib/schema-org'

// Served as a route handler instead of app/robots.ts: the robots metadata API can't emit comments,
// and the comments point AI crawlers to llms.txt

const ROBOTS = `# Wild Goose - AI resources

# Website overview for AI systems:
# ${SITE_URL}/llms.txt

User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

export function GET() {
  return new Response(ROBOTS, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
