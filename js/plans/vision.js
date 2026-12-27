// Yıllık büyük hedefler: polaroid tarzı vizyon panosu
const Vision = (() => {
  const $ = (id) => document.getElementById(id);
  const now = new Date();
  // Aralık ayında varsayılan olarak yeni yıl gösterilir.
  let year = now.getFullYear() + (now.getMonth() === 11 ? 1 : 0);

  function render() {
    $('year-title').textContent = `${year} Vizyon Panom`;
    const items = Store.data.vision.filter((v) => v.year === year);
    $('vision-board').replaceChildren(...items.map((item) => {
      const card = document.createElement('figure');
      card.className = item.done ? 'polaroid done' : 'polaroid';
      const caption = document.createElement('figcaption');
      caption.className = 'hand';
      caption.textContent = item.text;
      const done = document.createElement('button');
      done.className = 'link';
      done.textContent = item.done ? '✓ Başardım' : 'Başardım mı?';
      done.onclick = () => { item.done = !item.done; Store.save(); render(); };
      const remove = Images.deleteButton(() => {
        Store.data.vision.splice(Store.data.vision.indexOf(item), 1);
        Store.save();
        if (item.image) Images.remove(item.image).catch(() => {});
        render();
      });
      card.append(caption, done, remove);
      Images.show(card, item.image, item.text);
      return card;
    }));
  }

  function init() {
    $('year-prev').onclick = () => { year--; render(); };
    $('year-next').onclick = () => { year++; render(); };
    Images.handleForm($('vision-form'), $('vision-image'), (image) => {
      const text = $('vision-text').value.trim();
      if (!text) return;
      Store.data.vision.push({ year, text, image, done: false });
      Store.save();
      render();
    });
    render();
  }

  return { init };
})();
