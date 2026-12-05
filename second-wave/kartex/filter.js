const filter = document.querySelector('.filter');
const filterButtons = Array.from(filter.querySelectorAll('button'));
const tracks = Array.from(document.querySelectorAll('[data-track]'));
const status = document.getElementById('track-status');
const raceSwitch = document.querySelector('.race-switch');
const racePanels = document.querySelectorAll('[data-race-panel]');

function selectFilter(selected) {
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const track of tracks) {
    track.hidden = selected.dataset.filter !== 'all' && track.dataset.track !== selected.dataset.filter;
  }
  status.textContent = `Найдено трасс: ${tracks.filter(track => !track.hidden).length}`;
}

filter.hidden = false;
filter.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (selected) selectFilter(selected);
});

raceSwitch.hidden = false;
raceSwitch.addEventListener('click', event => {
  const selected = event.target.closest('button[data-race]');
  if (!selected) return;

  for (const button of raceSwitch.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const panel of racePanels) {
    panel.hidden = panel.dataset.racePanel !== selected.dataset.race;
  }
});

for (const panel of racePanels) {
  panel.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    const track = link && document.getElementById(link.hash.slice(1));
    if (track?.hidden) selectFilter(filterButtons[0]);
  });
}
