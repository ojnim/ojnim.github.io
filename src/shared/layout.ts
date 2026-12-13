export function injectHeader() {
  document.body.insertAdjacentHTML('afterbegin', `
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="/blog.html">Blog</a>
        <a href="/resource.html">Resource</a>
      </nav>
    </header>
  `);
}

export function injectFooter() {
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <p>© Copyright Seungmin Cho | Last updated: December 2026</p>
    </footer>
  `);
}
