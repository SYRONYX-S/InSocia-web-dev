import { blogArticles } from '@/data/blogsData';

export default function sitemap() {
  const baseUrl = 'https://www.insocia.in';
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/projects',
    '/focus-areas',
    '/partnerships',
    '/resources',
    '/careers',
    '/contact',
    '/privacy-policy',
    '/terms-of-use',
    '/cookie-policy',
    '/accessibility',
  ];

  const blogRoutes = blogArticles.map((b) => `/resources/${b.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
