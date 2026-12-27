// Dilim (halka) grafik, SVG ile çizilir.
const Chart = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs) => {
    const node = document.createElementNS(NS, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };

  // slices: [{ name, value, color }]
  function donut(container, slices, centerText) {
    if (!slices.length) return container.replaceChildren();
    const total = slices.reduce((s, x) => s + x.value, 0);
    const svg = el('svg', { viewBox: '0 0 200 200', role: 'img', 'aria-label': 'Harcama dağılımı grafiği' });
    const label = el('text', { x: 100, y: 96, 'text-anchor': 'middle', class: 'chart-name' });
    const value = el('text', { x: 100, y: 118, 'text-anchor': 'middle', class: 'chart-value' });
    const show = (name, text) => { label.textContent = name; value.textContent = text; };
    const reset = () => show('Toplam', centerText(total));

    let start = 0; // yüzde olarak
    for (const slice of slices) {
      const share = (slice.value / total) * 100;
      const gap = slices.length > 1 ? Math.min(0.6, share / 2) : 0; // dilimler arası boşluk
      const circle = el('circle', {
        cx: 100, cy: 100, r: 76, fill: 'none', 'stroke-width': 34, pathLength: 100,
        'stroke-dasharray': `${share - gap} ${100 - share + gap}`, 'stroke-dashoffset': -start,
        transform: 'rotate(-90 100 100)',
      });
      circle.style.stroke = slice.color;
      const pick = () => show(slice.name, `%${Math.round(share)} · ${centerText(slice.value)}`);
      circle.onclick = circle.onpointerenter = pick;
      circle.onpointerleave = (e) => { if (e.pointerType === 'mouse') reset(); };
      svg.append(circle);
      start += share;
    }
    reset();
    svg.append(label, value);
    container.replaceChildren(svg);
  }

  return { donut };
})();
