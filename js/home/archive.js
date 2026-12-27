// Geçmiş günleri gösterir.
const Archive = (() => {
  const $ = (id) => document.getElementById(id);
  const label = (key) => new Date(`${key}T12:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
  const hasData = (d) => d.mood || d.note || d.why || d.wins.length || d.work || d.diary || d.water || d.lemon || d.supplements;

  function show(key) {
    const d = Store.day(key);
    const mood = Daily.MOODS.find(([id]) => id === d.mood);
    const rows = [
      ['Ruh hali', mood ? mood[1] : '—'],
      ['Neden', d.why || '—'],
      ['Kendime not', d.note || '—'],
      ['Günlüğüm', d.diary || '—'],
      ['Yapılanlar', d.wins.map((w) => `${w.done ? '✓' : '○'} ${w.text}`).join('\n') || '—'],
      ['Çalışma süresi', Work.format(d.work)],
      ['Rutinler', `Limonlu / sirkeli su: ${d.lemon ? 'evet' : 'hayır'}\nTakviyeler: ${d.supplements ? 'evet' : 'hayır'}\nSu: ${d.water} bardak`],
    ];
    $('archive-detail').replaceChildren(...rows.flatMap(([title, text]) => {
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = title;
      dd.textContent = text;
      return [dt, dd];
    }));
  }

  function open() {
    const keys = Object.keys(Store.data.days).filter((k) => hasData(Store.day(k))).sort().reverse();
    $('archive-date').replaceChildren(...keys.map((k) => new Option(label(k), k)));
    $('archive-date').hidden = !keys.length;
    if (keys.length) show(keys[0]);
    else $('archive-detail').textContent = 'Henüz kayıt yok.';
    $('archive').showModal();
  }

  function init() {
    $('archive-open').onclick = open;
    $('archive-close').onclick = () => $('archive').close();
    $('archive-date').onchange = (e) => show(e.target.value);
  }

  return { init };
})();
