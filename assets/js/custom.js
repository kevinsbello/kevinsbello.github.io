document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('#site-nav');
  if (!nav) return;

  const button = nav.querySelector('.menu-toggle');
  const links = nav.querySelector('.nav-links');
  const themeButton = nav.querySelector('.theme-toggle');
  const root = document.documentElement;
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  }

  function updateThemeButton() {
    const label = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
    themeButton.title = label;
    themeButton.setAttribute('aria-label', label);
  }

  themeButton.addEventListener('click', () => {
    const dark = !isDark();
    // Switching back to the current system color also restores automatic changes.
    if (dark === systemDark.matches) delete root.dataset.theme;
    else root.dataset.theme = dark ? 'dark' : 'light';
    updateThemeButton();
    try {
      if (root.dataset.theme) localStorage.setItem('kb-theme', root.dataset.theme);
      else localStorage.removeItem('kb-theme');
    } catch (_) { /* The toggle still works for this page. */ }
  });

  function syncTheme() {
    try {
      const saved = localStorage.getItem('kb-theme');
      if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
      else delete root.dataset.theme;
    } catch (_) { /* Keep the current page preference. */ }
    updateThemeButton();
  }
  window.addEventListener('storage', syncTheme);
  window.addEventListener('pageshow', syncTheme);
  systemDark.addEventListener('change', updateThemeButton);
  updateThemeButton();
  themeButton.hidden = false;

  // The cached header is shared by pages and the homepage's Service anchor.
  function updateCurrentLink() {
    for (const link of nav.querySelectorAll('a')) {
      if (link.pathname === location.pathname && (!link.hash || link.hash === location.hash)) {
        link.setAttribute('aria-current', link.hash ? 'location' : 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
  updateCurrentLink();
  window.addEventListener('hashchange', updateCurrentLink);

  function setMenuOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav-open', open);
    links.classList.toggle('show', open);
  }

  button.addEventListener('click', () => setMenuOpen(!nav.classList.contains('nav-open')));
  links.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) setMenuOpen(false);
  });
  nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('nav-open')) {
      setMenuOpen(false);
      button.focus();
    }
  });
  // The toggle hides at the masthead container breakpoint (rem based, so text size
  // matters too); close the menu whenever the toggle is no longer rendered.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (nav.classList.contains('nav-open') && !button.getClientRects().length) setMenuOpen(false);
    }).observe(nav.closest('.site-header') || nav);
  }
});
