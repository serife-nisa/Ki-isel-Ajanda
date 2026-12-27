// Uygulamayı başlatır ve sekmeleri yönetir.
(() => {
  let shownDay = '';

  function renderHome() {
    const now = new Date();
    shownDay = Store.todayKey();
    document.getElementById('date').textContent = now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
    Greeting.render();
    Wins.render();
    Daily.render();
    Summary.render();
    Work.render();
  }

  document.getElementById('nav').onclick = (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    document.querySelectorAll('main > .tab').forEach((t) => (t.hidden = t.id !== `tab-${button.dataset.tab}`));
    document.querySelectorAll('#nav button').forEach((b) => b.toggleAttribute('aria-current', false));
    button.setAttribute('aria-current', 'page');
    scrollTo(0, 0);
  };

  Theme.init();
  Work.init();
  Archive.init();
  Goals.init();
  Vision.init();
  Wishlist.init();
  Budget.init();
  Library.init();
  Questions.init();
  Diary.init();
  Backup.init();
  Sudoku.init();
  renderHome();
  // Gece yarısı geçince yeni günü göster.
  setInterval(() => {
    if (Store.todayKey() !== shownDay) renderHome();
    else Greeting.render(); // saat değiştiyse mesaj yenilenir
  }, 30000);
})();
