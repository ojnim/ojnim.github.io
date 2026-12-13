import { marked } from 'marked';
import { injectFooter, injectHeader } from '../shared/layout';

injectHeader();
injectFooter();

const modules = import.meta.glob('/blogPosts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {} as Record<string, string>, content: raw };
  const [, fm, content] = match;
  const meta: Record<string, string> = {};
  fm.split('\n').forEach((line) => {
    const idx = line.indexOf(':');
    if (idx === -1) return;
    meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  });
  return { meta, content };
}

const slug = new URLSearchParams(window.location.search).get('slug');
const entry = Object.entries(modules).find(([path]) => path.endsWith(`/${slug}.md`));

const container = document.querySelector('.right_sidebar')!;

if (entry) {
  const { meta, content } = parseFrontmatter(entry[1]);
  document.title = meta.title ?? slug ?? 'Blog Post';
  container.innerHTML = `
    <h1>${meta.title ?? ''}</h1>
    <p class="blog-date">${meta.date ?? ''}</p>
    ${marked.parse(content)}
  `;
} else {
  container.innerHTML = '<p>Post not found.</p>';
}