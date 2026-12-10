import { serializeJsonLd } from '@/lib/structured-data'

export function JsonLd({ data }: { data: unknown }) {
  if (Array.isArray(data) && data.length === 0) return null
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
