// 4x4 Mini Sudoku. 0 = boş kare. Her satır, sütun ve 2x2 kutuda 1-4 bir kez bulunur.
const Sudoku = (() => {
  const PUZZLES = [
    '1000 0040 0200 0003',
    '0020 4000 0001 0300',
    '2000 0010 0300 0004',
    '0030 1000 0002 0400',
    '0100 0003 4000 0020',
  ].map((p) => p.replaceAll(' ', '').split('').map(Number));

  const $ = (id) => document.getElementById(id);
  let index = 0, cells = [], selected = null;

  let solution = [];

  // v sayısı i karesine kurallara göre yazılabilir mi?
  function fits(grid, i, v) {
    const row = (n) => Math.floor(n / 4), col = (n) => n % 4;
    const box = (n) => `${Math.floor(row(n) / 2)}${Math.floor(col(n) / 2)}`;
    return grid.every((x, j) => j === i || x !== v ||
      (row(i) !== row(j) && col(i) !== col(j) && box(i) !== box(j)));
  }

  // Bulmacayı deneme-yanılma ile çözer (her bulmacanın tek çözümü var).
  function solve(grid) {
    const i = grid.indexOf(0);
    if (i === -1) return grid;
    for (let v = 1; v <= 4; v++) {
      if (!fits(grid, i, v)) continue;
      const result = solve(grid.with(i, v));
      if (result) return result;
    }
    return null;
  }

  function render() {
    const given = PUZZLES[index];
    $('board').replaceChildren(...cells.map((v, i) => {
      const b = document.createElement('button');
      b.className = 'cell';
      if (given[i]) b.classList.add('given');
      if (i === selected) b.classList.add('selected');
      const wrong = v && v !== solution[i];
      if (wrong) b.classList.add('wrong');
      b.textContent = v || '';
      b.setAttribute('aria-label', `Satır ${Math.floor(i / 4) + 1}, sütun ${(i % 4) + 1}: ${v || 'boş'}${wrong ? ', yanlış' : ''}`);
      b.onclick = () => { if (!given[i]) { selected = i; render(); } };
      return b;
    }));
    const solved = cells.every((v, i) => v === solution[i]);
    const mistake = cells.some((v, i) => v && v !== solution[i]);
    $('game-status').textContent = solved ? 'Tebrikler, çözdün!' : mistake ? 'Kırmızı kare yanlış, tekrar dene' : `Bulmaca ${index + 1}/${PUZZLES.length} · Bir kare seç, sayıya dokun`;
  }

  function load(i) {
    index = i % PUZZLES.length;
    cells = [...PUZZLES[index]];
    solution = solve(PUZZLES[index]);
    selected = null;
    render();
  }

  function put(n) {
    if (selected === null) return;
    cells[selected] = n;
    render();
  }

  function init() {
    [1, 2, 3, 4, 0].forEach((n) => {
      const b = document.createElement('button');
      b.className = 'btn ghost';
      b.textContent = n || 'Sil';
      b.onclick = () => put(n);
      $('numpad').append(b);
    });
    $('game-open').onclick = () => $('game').showModal();
    $('game-close').onclick = () => $('game').close();
    $('game-reset').onclick = () => load(index);
    $('game-next').onclick = () => load(index + 1);
    load(0);
  }

  return { init, PUZZLES };
})();
