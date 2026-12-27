// Tüm veriler localStorage içinde tek bir nesnede tutulur.
const Store = (() => {
  const KEY = 'ajandam.v1';
  const empty = { theme: 'navy', days: {}, budget: [], books: [], shows: [], wallpaper: 'brick', answers: {}, questionIndex: 0, cycleStart: '', workStart: null, week: {}, month: {}, vision: [], wishes: [] };
  let data = { ...empty };
  try { data = { ...empty, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { /* kayıt yok veya bozuk */ }

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* depolama kapalı */ }
  };

  // Yerel tarihi "2026-12-27" biçiminde verir (toISOString UTC kullandığı için kullanmıyoruz).
  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // Bugünün kaydı; yoksa boş olarak oluşturulur.
  const blank = () => ({ wins: [], mood: null, why: '', note: '', lemon: false, supplements: false, water: 0, work: 0, diary: '' });
  // Eski kayıtlarda olmayan alanlar boş değerle tamamlanır. work = saniye.
  const day = (key) => {
    const d = (data.days[key] ??= blank());
    for (const [k, v] of Object.entries(blank())) d[k] ??= v;
    if (typeof d.mood === 'number') d.mood = ['tense', 'tired', 'normal', 'energetic', 'excited'][d.mood];
    return d;
  };
  const today = () => day(todayKey());

  return { data, save, day, today, todayKey };
})();
