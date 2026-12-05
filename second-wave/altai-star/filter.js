const filters = document.querySelector('.filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const rooms = Array.from(document.querySelectorAll('[data-room]'));
const status = document.querySelector('.status');

filters.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    let visible = 0;
    for (const room of rooms) {
      const matches = filter === 'all' || room.dataset.room.split(' ').includes(filter);
      room.hidden = !matches;
      visible += Number(matches);
    }
    status.textContent = 'Показано вариантов: ' + visible;
  });
}
