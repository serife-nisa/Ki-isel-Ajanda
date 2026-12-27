// "Küçük Adımlar" listesi
const Wins = (() => {
  const form = document.getElementById('win-form');
  const input = document.getElementById('win-input');
  const list = document.getElementById('win-list');

  function render() {
    const wins = Store.today().wins;
    list.replaceChildren(...wins.map((win, i) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      const text = document.createElement('span');
      const remove = document.createElement('button');
      box.type = 'checkbox';
      box.checked = win.done;
      box.onchange = () => { win.done = box.checked; Store.save(); render(); };
      text.textContent = win.text;
      label.className = win.done ? 'done' : '';
      label.append(box, text);
      remove.textContent = '✕';
      remove.setAttribute('aria-label', 'Sil');
      remove.onclick = () => { wins.splice(i, 1); Store.save(); render(); };
      li.append(label, remove);
      return li;
    }));
  }

  form.onsubmit = (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    Store.today().wins.push({ text, done: false });
    Store.save();
    input.value = '';
    render();
  };

  return { render };
})();
