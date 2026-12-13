import { injectHeader, injectFooter } from '../shared/layout';

injectHeader();
injectFooter();

interface PostMeta {
  slug: string;
  title: string;
  date: string;
}

const modules = import.meta.glob('/blogPosts/*.md', { as: 'raw', eager: true }) as Record<string, string>;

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

const posts: PostMeta[] = Object.entries(modules)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace('.md', '');
    const { meta } = parseFrontmatter(raw);
    return { slug, title: meta.title ?? slug, date: meta.date ?? slug };
  })
  .sort((a, b) => b.date.localeCompare(a.date)); // newest first

function renderPostList() {
  const container = document.querySelector('.right_sidebar');
  if (!container) return;

  const list = document.createElement('ul');
  list.className = 'blog-list';

  posts.forEach((post) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <a href="/blogPost.html?slug=${encodeURIComponent(post.slug)}">${post.title}</a>
      <span class="blog-date">${post.date}</span>
    `;
    list.appendChild(li);
  });

  container.appendChild(list);
}

renderPostList();