(() => {
  const key = 'carta-aa-afn:2026:v1:tema';
  const root = document.documentElement;
  const styleKey = 'carta-aa-afn:2026:v1:estilo';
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

  function readStyle() {
    try { return localStorage.getItem(styleKey)==='classico'?'classico':'glass'; } catch { return 'glass'; }
  }
  function applyStyle(style) {
    root.dataset.estilo=style;
    const sheet=document.getElementById('glass-style');
    if(sheet)sheet.media=style==='glass'?'all':'not all';
    const current=document.getElementById('current-style');
    if(current)current.textContent=style==='glass'?'Glass':'Clássico';
    const radio=document.querySelector('input[name="estilo"][value="'+style+'"]');
    if(radio)radio.checked=true;
  }
  applyStyle(readStyle());

  // Set the saved palette before the browser paints the page.
  applyTheme(readTheme());
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.dataset.tema);
    applyStyle(root.dataset.estilo);
    document.querySelector('.style-picker').addEventListener('change', event => {
      const style=event.target.value;
      if(!['glass','classico'].includes(style))return;
      applyStyle(style);
      try{localStorage.setItem(styleKey,style);}catch{}
    });
    document.querySelector('fieldset:has(input[name="tema"])').addEventListener('change', event => {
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
    if (event.key === styleKey || event.key === null) applyStyle(readStyle());
  });
})();
