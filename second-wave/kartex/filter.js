const filter = document.querySelector('.filter');
const filterButtons = Array.from(filter.querySelectorAll('button'));
const tracks = Array.from(document.querySelectorAll('[data-track]'));
const status = document.getElementById('track-status');

filter.hidden = false;
filter.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const track of tracks) {
    track.hidden = selected.dataset.filter !== 'all' && track.dataset.track !== selected.dataset.filter;
  }
  status.textContent = `Найдено трасс: ${tracks.filter(track => !track.hidden).length}`;
});
