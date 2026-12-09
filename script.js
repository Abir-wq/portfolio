(() => {
  'use strict';
  const themeToggle = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'clean';
    themeToggle.setAttribute('aria-pressed', String(dark));
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    document.querySelector('meta[name="theme-color"]').content = dark ? '#121820' : '#f6f8fa';
  }
  applyTheme(root.dataset.theme === 'dark');
  themeToggle.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    applyTheme(dark);
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch(e) {}
  });
  const nav = document.getElementById('nav');
  const menu = document.querySelector('.menu-toggle');
  function showNav(open) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); }
  menu.addEventListener('click', () => showNav(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => showNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (nav.classList.contains('open')) { showNav(false); menu.focus(); } } });
  if ('IntersectionObserver' in window) {
    const sections = [...document.querySelectorAll('main section[id]')];
    const links = [...nav.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { links.forEach(a => { if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); } });
    }, {rootMargin:'-20% 0px -60% 0px'});
    sections.forEach(s => observer.observe(s));
  }
})();
