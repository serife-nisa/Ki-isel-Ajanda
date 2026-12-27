// Haftalık planlar ve aylık hedefler (defter sayfası). Her hafta ve ay ayrı saklanır.
const Goals = (() => {
  const offsets = { week: 0, month: 0 };

  function period(type) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    const short = (x) => x.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
    if (type === 'week') {
      d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offsets.week * 7); // pazartesi
      const end = new Date(d);
      end.setDate(end.getDate() + 6);
      return { key: Store.todayKey(d), title: `${short(d)} – ${short(end)}` };
    }
    d.setDate(1);
    d.setMonth(d.getMonth() + offsets.month);
    return { key: Store.todayKey(d).slice(0, 7), title: d.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' }) };
  }

  function build(type, name, placeholder) {
    const panel = document.querySelector(`[data-panel="${type}"]`);
    panel.innerHTML = `
      <p class="muted">${name}</p>
      <div class="period"><button class="icon-btn" data-step="-1" aria-label="Önceki">‹</button><h2 class="hand"></h2><button class="icon-btn" data-step="1" aria-label="Sonraki">›</button></div>
      <ul class="lines"></ul>
      <form class="row nowrap"><input maxlength="120" placeholder="${placeholder}" aria-label="${placeholder}"><button class="btn small">Ekle</button></form>`;
    const list = panel.querySelector('ul');
    const form = panel.querySelector('form');

    function render() {
      const { key, title } = period(type);
      panel.querySelector('h2').textContent = title;
      const items = Store.data[type][key] ?? [];
      list.replaceChildren(...items.map((item, i) => {
        const li = document.createElement('li');
        const label = document.createElement('label');
        const box = document.createElement('input');
        const text = document.createElement('span');
        box.type = 'checkbox';
        box.checked = item.done;
        box.onchange = () => { item.done = box.checked; Store.save(); render(); };
        text.textContent = item.text;
        label.className = item.done ? 'done' : '';
        label.append(box, text);
        li.append(label, Images.deleteButton(() => { items.splice(i, 1); Store.save(); render(); }));
        return li;
      }));
    }

    panel.querySelectorAll('[data-step]').forEach((b) => {
      b.onclick = () => { offsets[type] += Number(b.dataset.step); render(); };
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      const text = form.elements[0].value.trim();
      if (!text) return;
      (Store.data[type][period(type).key] ??= []).push({ text, done: false });
      Store.save();
      form.reset();
      render();
    };
    render();
  }

  function init() {
    build('week', 'Haftalık planım', 'Bu hafta ne yapacaksın?');
    build('month', 'Aylık hedeflerim', 'Bu ayki hedefin');

    // Planlar içindeki alt sekmeler
    const tabs = document.getElementById('plan-tabs');
    tabs.onclick = (e) => {
      const view = e.target.dataset.view;
      if (!view) return;
      [...tabs.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
      document.querySelectorAll('#tab-plans [data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== view));
    };
  }

  return { init };
})();
