const Theme = (() => {
  const THEMES = { navy: 'Lacivert – Bej', sage: 'Adaçayı – Krem', burgundy: 'Bordo – Bej', dark: 'Koyu mod' };
  const button = document.getElementById('theme-btn');
  const menu = document.getElementById('theme-menu');

  const open = (show) => { menu.hidden = !show; button.setAttribute('aria-expanded', show); };

  function apply(name) {
    if (!THEMES[name]) name = 'navy';
    document.documentElement.dataset.palette = name;
    Store.data.theme = name;
    Store.save();
    [...menu.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.name === name));
  }

  function init() {
    for (const [name, label] of Object.entries(THEMES)) {
      const b = document.createElement('button');
      b.dataset.name = name;
      b.textContent = label;
      b.onclick = () => { apply(name); open(false); };
      menu.append(b);
    }
    button.onclick = () => open(menu.hidden);
    document.addEventListener('click', (e) => { if (!e.target.closest('.theme')) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
    apply(Store.data.theme);
  }

  return { init };
})();
