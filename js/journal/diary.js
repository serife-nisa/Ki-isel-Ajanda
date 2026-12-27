// Serbest günlük: her güne bir sayfa
const Diary = (() => {
  const $ = (id) => document.getElementById(id);
  let date = Store.todayKey();

  function render() {
    $('diary-date').value = date;
    $('diary-date').max = Store.todayKey();
    $('diary-title').textContent = new Date(`${date}T12:00`)
      .toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
    $('diary-text').value = Store.data.days[date]?.diary ?? '';
  }

  function init() {
    $('diary-date').onchange = (e) => { date = e.target.value || Store.todayKey(); render(); };
    $('diary-text').oninput = (e) => { Store.day(date).diary = e.target.value; Store.save(); };
    // Bölüm her açıldığında bugünün sayfası gelir.
    document.querySelector('[data-view="diary"]').addEventListener('click', () => { date = Store.todayKey(); render(); });
    render();
  }

  return { init };
})();
