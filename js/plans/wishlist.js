// İstek listesi: etiket görünümünde kartlar
const Wishlist = (() => {
  const $ = (id) => document.getElementById(id);

  function render() {
    $('wish-list').replaceChildren(...Store.data.wishes.map((item, i) => {
      const li = document.createElement('li');
      li.className = item.done ? 'wish done' : 'wish';
      const body = document.createElement('div');
      body.className = 'grow';
      const name = document.createElement('p');
      name.className = 'strong';
      name.textContent = item.text;
      const info = document.createElement('p');
      info.className = 'muted';
      info.textContent = [item.kind === 'need' ? 'İhtiyaç' : 'Heves',
        item.price ? `${item.price.toLocaleString('tr-TR')} ₺` : ''].filter(Boolean).join(' · ');
      const done = document.createElement('button');
      done.className = 'link';
      done.textContent = item.done ? '✓ Aldım' : 'Aldım mı?';
      done.onclick = () => { item.done = !item.done; Store.save(); render(); };
      const remove = Images.deleteButton(() => {
        Store.data.wishes.splice(i, 1);
        Store.save();
        if (item.image) Images.remove(item.image).catch(() => {});
        render();
      });
      const actions = document.createElement('div');
      actions.className = 'row';
      actions.append(done, remove);
      body.append(name, info, actions);
      li.append(body);
      Images.show(li, item.image, item.text);
      return li;
    }));
  }

  function init() {
    Images.handleForm($('wish-form'), $('wish-image'), (image) => {
      const text = $('wish-text').value.trim();
      if (!text) return;
      Store.data.wishes.push({ text, image, kind: $('wish-kind').value, price: Number($('wish-price').value) || 0, done: false });
      Store.save();
      render();
    });
    render();
  }

  return { init };
})();
