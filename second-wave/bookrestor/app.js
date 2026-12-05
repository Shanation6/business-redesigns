const controls = document.querySelector('.folio-controls');
const shots = document.querySelector('.folio-photos');
controls.hidden = false;
controls.addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  const view = button.dataset.view;
  shots.dataset.mode = view;
  for (const option of controls.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const photo of shots.querySelectorAll('figure')) {
    photo.hidden = view === 'compare' ? photo.dataset.shot === 'inside' : photo.dataset.shot !== view;
  }
});
