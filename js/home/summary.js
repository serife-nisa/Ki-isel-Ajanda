// Bütçe, son kitap/film ve döngü günü kutuları
const Summary = (() => {
  const $ = (id) => document.getElementById(id);
  const money = (n) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

  function renderBudget() {
    const month = Store.todayKey().slice(0, 7);
    const all = Store.data.budget;
    const thisMonth = all.filter((x) => x.date.startsWith(month));
    $('budget-balance').textContent = money(Budget.total(all, 'income') - Budget.total(all, 'expense'));
    $('budget-detail').textContent = thisMonth.length
      ? `Bu ay harcanan: ${money(Budget.total(thisMonth, 'expense'))}` : 'Bu ay kayıt yok';
  }

  function renderItem(box, item, detail, emptyText) {
    const title = document.createElement('p');
    const info = document.createElement('p');
    title.className = 'strong';
    info.className = 'muted';
    title.textContent = item ? item.title : 'Henüz yok';
    info.textContent = item ? detail : emptyText;
    $(box).replaceChildren(title, info);
    if (item?.image) {
      Images.show($(box), item.image, item.title);
      $(box).querySelector('img').className = 'thumb';
    }
  }

  function renderMedia() {
    const book = Library.latest(Store.data.books.filter((b) => b.status === 'reading'));
    const show = Library.latest(Store.data.shows);
    renderItem('home-book', book, 'Okuyorum', 'Günlük sekmesinden ekle');
    renderItem('home-show', show, 'İzledim', 'Günlük sekmesinden ekle');
  }

  function renderCycle() {
    const start = Store.data.cycleStart;
    $('cycle-start').value = start;
    $('cycle-start').max = Store.todayKey();
    const days = start ? Math.round((Date.parse(Store.todayKey()) - Date.parse(start)) / 86400000) + 1 : 0;
    $('cycle-day').textContent = days > 0 ? `${days}. gün` : '—';
  }

  $('cycle-start').onchange = (e) => { Store.data.cycleStart = e.target.value; Store.save(); renderCycle(); };

  function render() { renderBudget(); renderMedia(); renderCycle(); }
  return { render, money };
})();
