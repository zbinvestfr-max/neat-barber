import { getCollection } from 'astro:content';
export async function getPublishedArticles() {
  const all = await getCollection('mag', ({ data }) => !data.draft);
  // Ordre d'affichage choisi à la main (champ order), pour alterner les types de photos
  return all.sort((a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime());
}
