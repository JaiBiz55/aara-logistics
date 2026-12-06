import type { MetadataRoute } from 'next';
import { SITE_URL } from './seo';

const serviceSlugs = [
  'supply-chain-solutions',
  'warehouse-equipment-rental',
  'transportation-ftl',
  'first-mile',
  'middle-mile',
  'last-mile',
  'quick-commerce',
  'dark-store-solutions',
  'delivery-solutions',
  'ecom-solution',
  'cold-chain-logistics',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    ...serviceSlugs.map((slug) => ({
      url: `${SITE_URL}/services/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
