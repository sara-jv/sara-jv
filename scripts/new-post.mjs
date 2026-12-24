// npm run new "My post title"
import { mkdirSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
const slug = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
if (!slug) {
  console.error('Give the post a title: npm run new "My post title"');
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const file = `src/content/blog/${slug}.md`;
mkdirSync('src/content/blog', { recursive: true });
try {
  writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndescription: ""\ndate: ${date}\ndraft: true\n---\n\n`, { flag: 'wx' });
} catch (err) {
  if (err.code !== 'EEXIST') throw err;
  console.error(`${file} already exists`);
  process.exit(1);
}
console.log(`Created ${file}. Remove "draft: true" when it is ready to publish.`);
