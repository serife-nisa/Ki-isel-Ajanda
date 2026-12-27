// Ruh hali, günlük not ve rutinler
const Daily = (() => {
  // id, etiket, yüz çizimi (gözler her yüzde aynı)
  const MOODS = [
    ['energetic', 'Enerjik', 'M8 14q4 4.5 8 0'],
    ['excited', 'Heyecanlı', 'M7.5 13.5q4.5 7 9 0z'],
    ['normal', 'Normal', 'M8.5 15.5h7'],
    ['tired', 'Yorgun', 'M10 16h4M7.5 11.5h3M13.5 11.5h3'],
    ['tense', 'Gergin', 'M7.5 16l2-1.5 2.5 1.5 2.500-1.500 2 1.500'],
    ['sad', 'Üzgün', 'M8.5 16.5q3.5-3 7 0M16 12v1.5'],
    ['awful', 'Berbat', 'M7.5 17.5q4.5-7 9 0z'],
  ];
  const moodBox = document.getElementById('moods');
  const note = document.getElementById('note');
  const why = document.getElementById('why');
  const whyBox = document.getElementById('why-box');
  const routines = document.getElementById('routines');

  function pill(label, pressed, onClick) {
    const b = document.createElement('button');
    b.className = 'pill';
    b.textContent = label;
    b.setAttribute('aria-pressed', pressed);
    b.onclick = onClick;
    return b;
  }

  function renderMoods() {
    const day = Store.today();
    moodBox.replaceChildren(...MOODS.map(([id, label, face]) => {
      const b = document.createElement('button');
      b.innerHTML = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9 9.5h.01M15 9.5h.01${face}"/></svg>${label}`;
      b.setAttribute('aria-pressed', day.mood === id);
      b.onclick = () => { Store.today().mood = id; Store.save(); renderMoods(); };
      return b;
    }));
    const selected = MOODS.find(([id]) => id === day.mood);
    whyBox.hidden = !selected;
    if (selected) document.getElementById('why-label').textContent = `Neden ${selected[1].toLocaleLowerCase('tr-TR')} hissediyorsun?`;
    why.value = day.why;
  }

  function renderRoutines() {
    const day = Store.today();
    const toggle = (key) => () => { Store.today()[key] = !Store.today()[key]; Store.save(); renderRoutines(); };
    const addWater = (n) => () => { const d = Store.today(); d.water = Math.max(0, d.water + n); Store.save(); renderRoutines(); };

    const water = document.createElement('div');
    water.className = 'pill water';
    const minus = document.createElement('button');
    const plus = document.createElement('button');
    const count = document.createElement('span');
    minus.textContent = '−'; minus.setAttribute('aria-label', 'Su azalt'); minus.onclick = addWater(-1);
    plus.textContent = '+'; plus.setAttribute('aria-label', 'Su ekle'); plus.onclick = addWater(1);
    count.textContent = `Su: ${day.water} bardak`;
    water.append(minus, count, plus);

    routines.replaceChildren(
      pill('Limonlu / sirkeli su', day.lemon, toggle('lemon')),
      pill('Takviyeler', day.supplements, toggle('supplements')),
      water,
    );
  }

  why.oninput = () => { Store.today().why = why.value; Store.save(); };
  note.oninput = () => { Store.today().note = note.value; Store.save(); };

  function render() {
    renderMoods();
    renderRoutines();
    note.value = Store.today().note;
  }

  return { render, MOODS };
})();
