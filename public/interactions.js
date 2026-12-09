const root = document.querySelector('.directory-window');
if (root) {
  const cards = [...root.querySelectorAll('[data-id]')],
    valid = new Set(cards.map((e) => e.dataset.id));
  let saved = new Set(),
    view = 'all';
  try {
    const value = JSON.parse(localStorage.getItem('switchboard:saved') || '[]');
    if (Array.isArray(value))
      saved = new Set(value.filter((v) => valid.has(v)));
  } catch {}
  const search = document.getElementById('link-search'),
    collection = document.getElementById('link-collection');
  function update() {
    let count = 0;
    for (const card of cards) {
      const chosen = saved.has(card.dataset.id),
        button = card.querySelector('[data-save]');
      button.textContent = chosen ? 'Saved' : 'Save';
      button.setAttribute('aria-pressed', String(chosen));
      card.hidden = !(
        card.textContent
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()) &&
        (collection.value === 'all' ||
          card.dataset.collection === collection.value) &&
        (view === 'all' || chosen)
      );
      if (!card.hidden) count++;
    }
    document.getElementById('link-count').textContent =
      count +
      (count === 1 ? ' link · ' : ' links · ') +
      saved.size +
      ' saved on this device';
    document.getElementById('link-empty').hidden = count > 0;
  }
  for (const button of root.querySelectorAll('[data-save]'))
    button.addEventListener('click', () => {
      const id = button.dataset.save;
      saved.has(id) ? saved.delete(id) : saved.add(id);
      try {
        localStorage.setItem('switchboard:saved', JSON.stringify([...saved]));
      } catch {}
      update();
    });
  for (const button of root.querySelectorAll('[data-view]'))
    button.addEventListener('click', () => {
      view = button.dataset.view;
      for (const other of root.querySelectorAll('[data-view]'))
        other.setAttribute('aria-pressed', String(other === button));
      update();
    });
  search.addEventListener('input', update);
  collection.addEventListener('change', update);
  update();
}
