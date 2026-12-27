// Görseller küçültülüp IndexedDB'de saklanır (localStorage yaklaşık 5 MB ile sınırlıdır).
const Images = (() => {
  let db;
  const open = () => (db ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('ajandam', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('images');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));

  async function run(mode, action) {
    const tx = (await open()).transaction('images', mode);
    const req = action(tx.objectStore('images'));
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  }

  // En uzun kenarı 800 piksele indirir, JPEG yapar.
  async function shrink(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const scale = Math.min(1, 800 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; // şeffaf görseller siyah olmasın
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.8);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function add(file) {
    const data = await shrink(file);
    const id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    await run('readwrite', (s) => s.put(data, id));
    return id;
  }

  const get = (id) => run('readonly', (s) => s.get(id));
  const remove = (id) => run('readwrite', (s) => s.delete(id));

  // Verilen kayda ait görseli <img> olarak ekler.
  function show(parent, id, alt) {
    if (!id) return;
    const img = document.createElement('img');
    img.alt = alt;
    parent.prepend(img);
    get(id).then((data) => (data ? (img.src = data) : img.remove())).catch(() => img.remove());
  }

  // Yanlışlıkla silmeyi önlemek için iki kez dokunmak gerekir.
  function deleteButton(onConfirm) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'link';
    b.textContent = 'Sil';
    b.onclick = () => {
      if (b.textContent === 'Sil') {
        b.textContent = 'Emin misin?';
        setTimeout(() => (b.textContent = 'Sil'), 3000);
      } else onConfirm();
    };
    return b;
  }

  // Vizyon panosu ve istek listesi formlarının ortak kaydetme adımı
  function handleForm(form, fileInput, onSave) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const error = form.querySelector('.form-error') ?? document.getElementById('plan-error');
      const button = form.querySelector('.btn');
      error.textContent = '';
      button.disabled = true;
      try {
        const file = fileInput.files[0];
        onSave(file ? await add(file) : null);
        form.reset();
      } catch (err) {
        error.textContent = 'Görsel kaydedilemedi. JPG veya PNG dene ya da görselsiz ekle.';
      }
      button.disabled = false;
    };
  }

  // Yedekleme için: verilen görselleri oku / geri yaz
  async function exportMany(ids) {
    const result = {};
    for (const id of ids) {
      const data = await get(id);
      if (data) result[id] = data;
    }
    return result;
  }

  async function importMany(images) {
    for (const [id, data] of Object.entries(images)) {
      if (String(data).startsWith('data:image/')) await run('readwrite', (s) => s.put(data, id));
    }
  }

  return { add, exportMany, importMany, show, remove, deleteButton, handleForm };
})();
