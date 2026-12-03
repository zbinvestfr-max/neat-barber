import type { APIRoute } from 'astro';
import { getPublishedArticles } from '../data/mag';
import { TEAM, SITE_URL } from '../data/salon';

const STATIC = ['/', '/prestations', '/prestations/rituel-signature', '/booking', '/equipe', '/salon', '/produits', '/carte-cadeau', '/faq', '/mentions-legales', '/politique-confidentialite', '/politique-cookies'];

export const GET: APIRoute = async () => {
  const articles = await getPublishedArticles();
  const urls = [
    ...STATIC,
    ...TEAM.filter((b) => b.published).map((b) => `/equipe/${b.slug}`),
    ...(articles.length ? ['/le-mag', ...articles.map((a) => `/le-mag/${a.id}`)] : []),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${new URL(u, SITE_URL).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
