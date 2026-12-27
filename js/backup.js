// Tüm kayıtları ve görselleri tek bir dosyaya yedekler, geri yükler.
const Backup = (() => {
  const $ = (id) => document.getElementById(id);
  const status = (text) => ($('backup-status').textContent = text);

  // Claude içinde indirme izni gerekir; normal web sitesinde bağlantı yeterlidir.
  async function download(filename, text) {
    if (window.claude?.use) {
      const downloads = await window.claude.use('downloads');
      if (!downloads) throw new Error('unavailable');
      await downloads.save({ filename, data: text });
      return;
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  async function save() {
    status('Hazırlanıyor…');
    try {
      const { vision, wishes, books, shows } = Store.data;
      const ids = [...vision, ...wishes, ...books, ...shows].map((x) => x.image).filter(Boolean);
      const backup = { app: 'ajandam', version: 1, data: Store.data, images: await Images.exportMany(ids) };
      await download(`ajandam-yedek-${Store.todayKey()}.json`, JSON.stringify(backup));
      status('Yedek dosyası hazırlandı. İndirilenler klasörünü kontrol et.');
    } catch (e) {
      status('Yedek alınamadı.');
    }
  }

  function isValid(backup) {
    const d = backup?.data;
    return backup?.app === 'ajandam' && d && typeof d.days === 'object' &&
      ['budget', 'vision', 'wishes', 'books', 'shows'].every((k) => Array.isArray(d[k]));
  }

  function init() {
    let pending = null;
    $('backup-save').onclick = save;
    $('backup-file').onchange = async (e) => {
      pending = null;
      try {
        const backup = JSON.parse(await e.target.files[0].text());
        if (isValid(backup)) pending = backup;
      } catch (err) { /* okunamayan dosya */ }
      $('backup-restore').hidden = !pending;
      status(pending ? 'Dosya uygun. Yüklersen şu anki kayıtlar silinip yedektekiler gelir.' : 'Bu bir Ajandam yedeği değil.');
    };
    $('backup-restore').onclick = async () => {
      try {
        await Images.importMany(pending.images ?? {});
        Object.assign(Store.data, pending.data);
        localStorage.setItem('ajandam.v1', JSON.stringify(Store.data)); // hata olursa yakalanır
        location.reload();
      } catch (err) {
        status('Geri yüklenemedi. Cihazda yer kalmamış olabilir.');
      }
    };
  }

  return { init };
})();
