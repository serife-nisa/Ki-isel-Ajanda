// Kitap rafı ve film/dizi afiş duvarı
const Library = (() => {
  const $ = (id) => document.getElementById(id);
  const STATUS = { reading: 'Okuyorum', finished: 'Okudum', dropped: 'Yarım bıraktım' };
  const PER_SHELF = 3;
  let open = null; // detay penceresindeki kayıt: { list, item }

  // Kapak: görsel varsa görsel, yoksa başlık yazılı düz kapak
  function cover(item, className) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.setAttribute('aria-label', item.title);
    const title = document.createElement('span');
    title.textContent = item.title;
    b.append(title);
    Images.show(b, item.image, item.title);
    return b;
  }

  function renderShelves() {
    const books = Store.data.books;
    const rows = Math.max(3, Math.ceil(books.length / PER_SHELF)); // boşken de raflar görünsün
    $('shelves').replaceChildren(...Array.from({ length: rows }, (_, row) => {
      const shelf = document.createElement('div');
      shelf.className = 'shelf';
      for (const item of books.slice(row * PER_SHELF, (row + 1) * PER_SHELF)) {
        const b = cover(item, `book ${item.status}`);
        b.onclick = () => show('books', item);
        shelf.append(b);
      }
      return shelf;
    }));
  }

  function renderWall() {
    $('wall').dataset.paper = Store.data.wallpaper;
    [...$('papers').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.paper === Store.data.wallpaper));
    const shows = Store.data.shows;
    $('wall').replaceChildren(...shows.map((item) => {
      const b = cover(item, 'poster');
      b.onclick = () => show('shows', item);
      return b;
    }));
    if (!shows.length) {
      const empty = document.createElement('p');
      empty.className = 'wall-empty';
      empty.textContent = 'Duvarın boş. İlk afişini as.';
      $('wall').append(empty);
    }
  }

  function render() {
    renderShelves();
    renderWall();
    Summary.render();
  }

  function show(list, item) {
    open = { list, item };
    const isBook = list === 'books';
    $('item-title').textContent = item.title;
    $('item-status-box').hidden = !isBook;
    $('item-latest').hidden = isBook;
    $('item-latest').textContent = 'Son izlediğim bu';
    if (isBook) $('item-status').value = item.status;
    $('item-note').value = item.note;
    $('item-note').placeholder = isBook ? 'Nasıl buldun? Sende ne bıraktı?' : 'Nasıl buldun?';
    $('item-image').value = '';
    $('item-error').textContent = '';
    $('item-delete').replaceChildren(Images.deleteButton(() => {
      const items = Store.data[list];
      items.splice(items.indexOf(item), 1);
      Store.save();
      if (item.image) Images.remove(item.image).catch(() => {});
      $('item').close();
      render();
    }));
    $('item').showModal();
  }

  function init() {
    Images.handleForm($('book-form'), $('book-image'), (image) => {
      const title = $('book-title').value.trim();
      if (!title) return;
      Store.data.books.push({ title, image, status: $('book-status').value, note: '', updated: Date.now() });
      Store.save();
      render();
    });
    Images.handleForm($('show-form'), $('show-image'), (image) => {
      const title = $('show-title').value.trim();
      if (!title) return;
      Store.data.shows.push({ title, image, note: '', updated: Date.now() });
      Store.save();
      render();
    });

    $('item-close').onclick = () => $('item').close();
    $('item-note').oninput = (e) => { open.item.note = e.target.value; Store.save(); };
    $('item-status').onchange = (e) => {
      Object.assign(open.item, { status: e.target.value, updated: Date.now() });
      Store.save();
      render();
    };
    $('item-latest').onclick = () => {
      open.item.updated = Date.now();
      Store.save();
      render();
      $('item-latest').textContent = '✓ Ana ekranda';
    };
    $('item-image').onchange = async (e) => {
      const { item } = open;
      const file = e.target.files[0];
      if (!file) return;
      try {
        const old = item.image;
        item.image = await Images.add(file);
        Store.save();
        if (old) Images.remove(old).catch(() => {});
        render();
      } catch (err) {
        $('item-error').textContent = 'Görsel kaydedilemedi. JPG veya PNG dene.';
      }
    };

    $('papers').onclick = (e) => {
      if (!e.target.dataset.paper) return;
      Store.data.wallpaper = e.target.dataset.paper;
      Store.save();
      renderWall();
    };

    // Günlük sekmesindeki alt sekmeler
    const tabs = $('journal-tabs');
    tabs.onclick = (e) => {
      const view = e.target.dataset.view;
      if (!view) return;
      [...tabs.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
      document.querySelectorAll('#tab-journal [data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== view));
    };
    renderShelves();
    renderWall();
  }

  // En son güncellenen kayıt (ana ekran için)
  const latest = (items) => [...items].sort((a, b) => b.updated - a.updated)[0];

  return { init, latest, STATUS };
})();
