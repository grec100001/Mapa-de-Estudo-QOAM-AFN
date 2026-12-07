(() => {
  const key = 'carta-aa-afn:2026:v1:tema';
  const root = document.documentElement;
  const themes = {
    claro: { label: 'Claro', chrome: '#153d45' },
    escuro: { label: 'Escuro', chrome: '#142426' },
    matrix: { label: 'Matrix', chrome: '#0d2115' },
    dark: { label: 'Cinza', chrome: '#303030' }
  };

  function readTheme() {
    try {
      const saved = localStorage.getItem(key);
      return Object.hasOwn(themes, saved) ? saved : 'claro';
    } catch {
      return 'claro';
    }
  }

  function applyTheme(theme) {
    root.dataset.tema = theme;
    document.querySelector('meta[name="theme-color"]').content = themes[theme].chrome;
    const current = document.getElementById('current-theme');
    if (current) current.textContent = themes[theme].label;
    const selected = document.querySelector('input[name="tema"][value="' + theme + '"]');
    if (selected) selected.checked = true;
  }

  // Set the saved palette before the browser paints the page.
  applyTheme(readTheme());
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.dataset.tema);
    document.querySelector('.theme-picker').addEventListener('change', event => {
      const theme = event.target.value;
      applyTheme(theme);
      try {
        localStorage.setItem(key, theme);
      } catch {
        // A browser with restricted storage can still switch themes for this visit.
      }
    });
  });

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) applyTheme(readTheme());
  });
})();
