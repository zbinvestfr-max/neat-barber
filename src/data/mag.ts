import { getCollection } from 'astro:content';
export async function getPublishedArticles() {
  const all = await getCollection('mag', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.order - b.data.order);
}
