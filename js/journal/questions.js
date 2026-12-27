// Soru kartı: her sorunun cevabı ayrı saklanır ve sonradan değiştirilebilir.
const Questions = (() => {
  const $ = (id) => document.getElementById(id);

  const index = () => (Store.data.questionIndex + QUESTIONS.length) % QUESTIONS.length;

  function renderSaved() {
    const saved = QUESTIONS.map((q, i) => ({ ...q, i, answer: Store.data.answers[q.text] }))
      .filter((q) => q.answer)
      .sort((a, b) => b.answer.date.localeCompare(a.answer.date));
    $('question-count').textContent = `${saved.length} / ${QUESTIONS.length} soru cevaplandı`;
    $('answers').replaceChildren(...saved.map((q) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const text = document.createElement('p');
      const edit = document.createElement('button');
      summary.textContent = q.text;
      text.textContent = q.answer.text;
      edit.className = 'link';
      edit.textContent = 'Düzenle';
      edit.onclick = () => { go(q.i); $('answer').focus(); };
      details.append(summary, text, edit);
      return details;
    }));
  }

  function render() {
    const q = QUESTIONS[index()];
    $('question-category').textContent = q.category;
    $('question-text').textContent = q.text;
    $('answer').value = Store.data.answers[q.text]?.text ?? '';
    renderSaved();
  }

  function go(i) { Store.data.questionIndex = i; Store.save(); render(); }

  function init() {
    $('question-prev').onclick = () => go(index() - 1);
    $('question-next').onclick = () => go(index() + 1);
    $('question-random').onclick = () => {
      const open = QUESTIONS.map((q, i) => i).filter((i) => i !== index() && !Store.data.answers[QUESTIONS[i].text]);
      if (open.length) go(open[Math.floor(Math.random() * open.length)]);
    };
    // Yazdıkça kaydedilir.
    $('answer').oninput = () => {
      const { text } = QUESTIONS[index()];
      const value = $('answer').value;
      if (value.trim()) Store.data.answers[text] = { text: value, date: Store.todayKey() };
      else delete Store.data.answers[text];
      Store.save();
      renderSaved();
    };
    render();
  }

  return { init };
})();
