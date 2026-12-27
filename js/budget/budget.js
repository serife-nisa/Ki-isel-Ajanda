// Gelir ve gider kayıtları. Kayıt: { type, category, amount, note, date }
const Budget = (() => {
  const $ = (id) => document.getElementById(id);
  let range = 'month';

  // Kuruş hatası olmasın diye tam sayıyla toplanır.
  const total = (items, type) =>
    items.filter((x) => x.type === type).reduce((s, x) => s + Math.round(x.amount * 100), 0) / 100;

  const find = (type, id) => CATEGORIES[type].find((c) => c.id === id) ?? CATEGORIES[type].at(-1);
  const formType = () => $('money-form').elements.type.value;

  function row(color, title, detail, amount) {
    const li = document.createElement('li');
    const dot = document.createElement('span');
    const text = document.createElement('div');
    const name = document.createElement('p');
    const info = document.createElement('p');
    const value = document.createElement('strong');
    dot.className = 'dot';
    dot.style.background = color;
    text.className = 'grow';
    name.textContent = title;
    info.className = 'muted';
    info.textContent = detail;
    value.textContent = amount;
    text.append(name, info);
    li.append(dot, text, value);
    return li;
  }

  // Seçilen türe göre kategori düğmeleri
  function renderCategories() {
    const type = formType();
    const legend = document.createElement('legend');
    legend.textContent = type === 'expense' ? 'Ne için harcadın?' : 'Gelir nereden geldi?';
    $('categories').replaceChildren(legend, ...CATEGORIES[type].map((c) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      const span = document.createElement('span');
      input.type = 'radio';
      input.name = 'category';
      input.value = c.id;
      input.required = true;
      span.textContent = c.name;
      label.append(input, span);
      return label;
    }));
    $('money-note').placeholder = type === 'expense' ? 'Ne aldın? (isteğe bağlı)' : 'Açıklama (isteğe bağlı)';
  }

  function render() {
    const { money } = Summary;
    const all = Store.data.budget;
    const month = Store.todayKey().slice(0, 7);
    const thisMonth = all.filter((x) => x.date.startsWith(month));
    const shown = range === 'month' ? thisMonth : all;

    $('balance').textContent = money(total(all, 'income') - total(all, 'expense'));
    $('month-summary').textContent = `Bu ay: +${money(total(thisMonth, 'income'))} gelir · −${money(total(thisMonth, 'expense'))} gider`;

    const spent = total(shown, 'expense');
    const slices = CATEGORIES.expense
      .map((c) => ({ ...c, value: total(shown.filter((x) => x.type === 'expense' && x.category === c.id), 'expense') }))
      .filter((c) => c.value > 0);
    Chart.donut($('chart'), slices, money);

    const ranked = [...slices].sort((a, b) => b.value - a.value);
    const percent = (v) => `%${Math.round((v / spent) * 100)}`;
    $('top-category').textContent = ranked.length
      ? `En çok harcadığın: ${ranked[0].name} (${percent(ranked[0].value)})` : 'Henüz harcama yok.';
    $('legend').replaceChildren(...ranked.map((c) => row(c.color, c.name, percent(c.value), money(c.value))));

    const sorted = [...shown].sort((a, b) => b.date.localeCompare(a.date));
    $('entries').replaceChildren(...sorted.map((item) => {
      const c = find(item.type, item.category);
      const date = new Date(`${item.date}T12:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
      const li = row(c.color ?? 'var(--primary)', c.name, [item.note, date].filter(Boolean).join(' · '),
        `${item.type === 'income' ? '+' : '−'}${money(item.amount)}`);
      li.append(Images.deleteButton(() => {
        all.splice(all.indexOf(item), 1);
        Store.save();
        update();
      }));
      return li;
    }));
    if (!sorted.length) $('entries').textContent = 'Henüz kayıt yok.';
  }

  // Bütçe sekmesini ve Ana Sayfa kutusunu birlikte yeniler.
  function update() { render(); Summary.render(); }

  function resetDate() {
    $('money-date').value = $('money-date').max = Store.todayKey();
  }

  function init() {
    const form = $('money-form');
    form.addEventListener('change', (e) => { if (e.target.name === 'type') renderCategories(); });
    form.onsubmit = (e) => {
      e.preventDefault();
      const amount = Math.round(Number($('money-amount').value) * 100) / 100;
      if (!(amount > 0)) return;
      Store.data.budget.push({
        type: formType(),
        category: form.elements.category.value,
        amount,
        note: $('money-note').value.trim(),
        date: $('money-date').value,
      });
      Store.save();
      $('money-amount').value = $('money-note').value = '';
      form.querySelector('[name="category"]:checked').checked = false;
      resetDate();
      update();
    };
    $('range').onclick = (e) => {
      if (!e.target.dataset.range) return;
      range = e.target.dataset.range;
      [...$('range').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.range === range));
      render();
    };
    // Sekme açılırken güncel güne göre yenile.
    document.querySelector('[data-tab="budget"]').addEventListener('click', () => { resetDate(); render(); });
    renderCategories();
    resetDate();
    render();
  }

  return { init, total };
})();
