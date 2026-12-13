import { injectHeader, injectFooter } from '../shared/layout';

injectHeader();
injectFooter();

interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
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

function parseTags(value?: string): string[] {
  if (!value) return [];
  return value
    .replace(/^\s*\[|\]\s*$/g, '')
    .split(',')
    .map((tag) => tag.trim().replace(/^['"]|['"]$/g, '').toLowerCase())
    .filter(Boolean);
}

const posts: PostMeta[] = Object.entries(modules)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace('.md', '');
    const { meta } = parseFrontmatter(raw);
    return {
      slug,
      title: meta.title ?? slug,
      date: meta.date ?? slug,
      tags: parseTags(meta.tags),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date)); // newest first

const defaultTags = ['development', 'linguistics', 'neuroscience'];
const tags = [...new Set([...defaultTags, ...posts.flatMap((post) => post.tags)])].sort();
let activeTag = 'all';

function renderTagList() {
  const container = document.querySelector('.filter-sidebar');
  if (!container) return;

  container.replaceChildren();
  const list = document.createElement('ul');
  list.className = 'filter-list';

  const filters = ['all', ...tags];
  filters.forEach((tag) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    const count = tag === 'all'
      ? posts.length
      : posts.filter((post) => post.tags.includes(tag)).length;

    button.type = 'button';
    button.className = `filter-button${activeTag === tag ? ' is-active' : ''}`;
    button.dataset.tag = tag;
    button.setAttribute('aria-pressed', String(activeTag === tag));

    const label = document.createElement('span');
    label.textContent = tag === 'all' ? 'All' : tag;
    const countLabel = document.createElement('span');
    countLabel.className = 'filter-count';
    countLabel.textContent = String(count);

    button.append(label, countLabel);
    button.addEventListener('click', () => {
      activeTag = tag;
      container.querySelectorAll<HTMLButtonElement>('.filter-button').forEach((tagButton) => {
        const isActive = tagButton.dataset.tag === activeTag;
        tagButton.classList.toggle('is-active', isActive);
        tagButton.setAttribute('aria-pressed', String(isActive));
      });
      renderPostList();
    });
    li.appendChild(button);
    list.appendChild(li);
  });

  container.appendChild(list);
}

function renderPostList() {
  const container = document.querySelector('.right_sidebar');
  if (!container) return;

  container.replaceChildren();
  const list = document.createElement('ul');
  list.className = 'blog-list';

  const visiblePosts = activeTag === 'all'
    ? posts
    : posts.filter((post) => post.tags.includes(activeTag));

  visiblePosts.forEach((post) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = `/blogPost.html?slug=${encodeURIComponent(post.slug)}`;
    link.textContent = post.title;
    const date = document.createElement('span');
    date.className = 'blog-date';
    date.textContent = post.date;
    li.append(link, date);
    list.appendChild(li);
  });

  if (visiblePosts.length === 0) {
    const emptyState = document.createElement('p');
    emptyState.className = 'blog-empty';
    emptyState.textContent = 'No posts in this category yet.';
    container.appendChild(emptyState);
  } else {
    container.appendChild(list);
  }
}

renderTagList();
renderPostList();