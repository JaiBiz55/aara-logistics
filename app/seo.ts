export const SITE_URL = 'https://www.aaralogistics.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const businessStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': ORGANIZATION_ID,
      name: 'AARA Logistics and Technology Pvt Ltd',
      alternateName: 'AARA Logistics',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon-512.png`,
      sameAs: ['https://share.google/xoTeG2EFDA4nulPlr'],
      hasMap: 'https://share.google/xoTeG2EFDA4nulPlr',
      email: 'support@aaralogistics.com',
      telephone: '+91-96633-77290',
      areaServed: { '@type': 'Country', name: 'India' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bommasandra Industrial Area',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560099',
        addressCountry: 'IN',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '18:00',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: '+91-96633-77290',
        email: 'support@aaralogistics.com',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'AARA Logistics',
      alternateName: 'AARA Logistics and Technology Pvt Ltd',
      inLanguage: 'en-IN',
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
};

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
