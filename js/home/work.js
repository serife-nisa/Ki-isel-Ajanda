// Çalışma süresi: kronometreyle tutulur veya elle yazılır. Süreler saniye olarak saklanır.
const Work = (() => {
  const $ = (id) => document.getElementById(id);
  const DAY = 24 * 3600;
  const midnight = () => new Date().setHours(0, 0, 0, 0);

  // Bugüne ait, henüz kaydedilmemiş kronometre süresi
  const running = () => Store.data.workStart
    ? Math.floor((Date.now() - Math.max(Store.data.workStart, midnight())) / 1000) : 0;

  const format = (s) => `${Math.floor(s / 3600)} sa ${Math.floor((s % 3600) / 60)} dk`;

  function render() {
    const on = Boolean(Store.data.workStart);
    const total = Math.min(DAY, Store.today().work + running());
    $('work-total').textContent = format(total) + (on ? ` ${total % 60} sn` : '');
    $('work-toggle').textContent = on ? 'Durdur ve kaydet' : 'Kronometreyi başlat';
  }

  // Geçen süreyi günlere böler (gece yarısını aşan çalışma için).
  function stop() {
    let from = Store.data.workStart;
    const now = Date.now();
    while (from < now) {
      const date = new Date(from);
      const end = Math.min(now, new Date(from).setHours(24, 0, 0, 0));
      const day = Store.day(Store.todayKey(date));
      day.work = Math.min(DAY, day.work + Math.round((end - from) / 1000));
      from = end;
    }
    Store.data.workStart = null;
  }

  function init() {
    $('work-toggle').onclick = () => {
      if (Store.data.workStart) stop();
      else Store.data.workStart = Date.now();
      Store.save();
      render();
    };
    $('work-form').onsubmit = (e) => {
      e.preventDefault();
      const hours = $('work-hours').value, minutes = $('work-minutes').value;
      if (hours === '' && minutes === '') return;
      const seconds = Number(hours) * 3600 + Number(minutes) * 60;
      const replace = e.submitter?.value === 'set';
      // Toplam değiştirilirken çalışan kronometre kapatılır, yoksa üstüne eklenir.
      if (replace && Store.data.workStart) stop();
      const day = Store.today();
      day.work = Math.min(DAY, Math.max(0, replace ? seconds : day.work + seconds));
      Store.save();
      e.target.reset();
      render();
    };
    setInterval(render, 1000);
  }

  return { init, render, format };
})();
