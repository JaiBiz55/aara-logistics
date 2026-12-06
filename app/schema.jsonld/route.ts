import { businessStructuredData, serializeJsonLd } from '../seo';

export const dynamic = 'force-static';

export function GET() {
  return new Response(serializeJsonLd(businessStructuredData), {
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
    },
  });
}
