import { getCollection } from 'astro:content';

export const SITE = {
  name: 'Sara Vega',
  line: 'Notes on the web and what I’m learning',
  description: 'Notes on the web, browsers and whatever I’m learning.',
  github: 'https://github.com/sara-jv',
  linkedin: 'https://www.linkedin.com/in/sara-j-vega/',
};

/** Newest first. Drafts show with `npm run dev` and are left out of the published site. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Dates in posts have no time zone, so format them in UTC to keep the day as written.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
