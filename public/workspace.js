import { read, save, download } from './device.js';
document.getElementById('compact-links').addEventListener('click', (e) => {
  const on = document
    .querySelector('.directory-window')
    .classList.toggle('compact');
  e.currentTarget.setAttribute('aria-pressed', String(on));
});
for (const b of document.querySelectorAll('[data-jump-collection]'))
  b.addEventListener('click', () => {
    const select = document.getElementById('link-collection');
    select.value = b.dataset.jumpCollection;
    select.dispatchEvent(new Event('change'));
  });
document.getElementById('export-links').addEventListener('click', () => {
  const selected = [
    ...document.querySelectorAll('[data-save][aria-pressed="true"]'),
  ].map((b) => {
    const row = b.closest('[data-id]'),
      a = row.querySelector('h2 a');
    return {
      title: a.textContent.trim(),
      url: a.href,
      collection: row.dataset.collection,
    };
  });
  document.getElementById('export-status').textContent = selected.length
    ? 'Saved list downloaded.'
    : 'Save a link before exporting.';
  if (selected.length)
    download(
      'saved-links.json',
      JSON.stringify(selected, null, 2),
      'application/json',
    );
});
