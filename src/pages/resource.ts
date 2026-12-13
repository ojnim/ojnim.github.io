import { injectHeader, injectFooter } from '../shared/layout';

injectHeader();
injectFooter();

const sidebar = document.querySelector('.filter-sidebar');
const categories = Array.from(document.querySelectorAll<HTMLElement>('.resource-category'));

if (sidebar) {
  const categoryCounts = categories.map((section) => ({
    id: section.dataset.category!,
    name: section.querySelector('h2')?.textContent?.trim() ?? section.dataset.category!,
    count: section.querySelectorAll('li').length,
    section,
  }));
  const total = categoryCounts.reduce((count, category) => count + category.count, 0);
  const list = document.createElement('ul');
  list.className = 'filter-list';

  const filters = [
    { id: 'all', name: 'All', count: total },
    ...categoryCounts,
  ];

  filters.forEach((category, index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    const count = index === 0 ? total : category.count;

    button.type = 'button';
    button.className = `filter-button${index === 0 ? ' is-active' : ''}`;
    button.dataset.category = category.id;
    button.setAttribute('aria-pressed', String(index === 0));

    const label = document.createElement('span');
    label.textContent = category.name;
    const countLabel = document.createElement('span');
    countLabel.className = 'filter-count';
    countLabel.textContent = String(count);
    button.append(label, countLabel);

    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.category;
      sidebar.querySelectorAll<HTMLButtonElement>('.filter-button').forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle('is-active', isActive);
        filterButton.setAttribute('aria-pressed', String(isActive));
      });
      categories.forEach((section) => {
        section.hidden = selectedCategory !== 'all' && section.dataset.category !== selectedCategory;
      });
    });

    item.appendChild(button);
    list.appendChild(item);
  });

  sidebar.appendChild(list);
}