'use strict';

function validateStay(arrival, departure, guests, today) {
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value + 'T12:00:00Z')) &&
    new Date(value + 'T12:00:00Z').toISOString().slice(0, 10) === value;
  if (!validDate(arrival) || !validDate(departure)) return 'Выберите корректные даты заезда и выезда.';
  if (arrival < today) return 'Дата заезда не может быть в прошлом.';
  if (departure <= arrival) return 'Выезд должен быть позже заезда — минимум на один день.';
  if (!Number.isInteger(Number(guests)) || Number(guests) < 1 || Number(guests) > 6) return 'Выберите от 1 до 6 гостей.';
  return '';
}

if (typeof module !== 'undefined') module.exports = {validateStay};

if (typeof document !== 'undefined') {
  const nav = document.getElementById('main-nav');
  const toggle = document.querySelector('.menu-toggle');
  function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => {
    const opened = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opened)); nav.classList.toggle('open', opened);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const dateString = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const today = dateString(new Date());
  const arrival = document.getElementById('arrival');
  const departure = document.getElementById('departure');
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate()+1);
  arrival.min = today; arrival.value = today;
  departure.min = dateString(tomorrow); departure.value = dateString(tomorrow);
  arrival.addEventListener('change', () => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(arrival.value)) {
      const next = new Date(arrival.value+'T12:00:00'); next.setDate(next.getDate()+1);
      departure.min = dateString(next);
      if (!departure.value || departure.value <= arrival.value) departure.value = dateString(next);
    }
    document.getElementById('stay-result').hidden = true;
  });
  ['departure','guests'].forEach(id => document.getElementById(id).addEventListener('change', () => { document.getElementById('stay-result').hidden = true; }));
  document.getElementById('stay-form').addEventListener('submit', event => {
    event.preventDefault();
    const guests = document.getElementById('guests').value;
    const status = document.getElementById('stay-status');
    const result = document.getElementById('stay-result');
    const error = validateStay(arrival.value, departure.value, guests, dateString(new Date()));
    status.classList.toggle('error', Boolean(error));
    if (error) {status.textContent=error;result.hidden=true;return;}
    const nights = Math.round((Date.parse(departure.value+'T12:00:00Z') - Date.parse(arrival.value+'T12:00:00Z')) / 86400000);
    const format = s => new Intl.DateTimeFormat('ru-RU', {day:'numeric',month:'long'}).format(new Date(s+'T12:00:00'));
    result.querySelector('p').textContent = `${format(arrival.value)} — ${format(departure.value)} · ночей: ${nights} · гостей: ${guests}.`;
    result.querySelector('a').href = document.body.dataset.bookingUrl;
    status.textContent = 'Даты выбраны. Откройте официальный модуль отеля, чтобы проверить наличие и завершить бронирование.';
    result.hidden=false;
  });

  const rooms = JSON.parse(document.getElementById('room-data').textContent);
  const cards = [...document.querySelectorAll('.room')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    cards.forEach(card => {card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);});
    const count = cards.filter(card => !card.hidden).length;
    document.getElementById('room-count').textContent = `Показано номеров: ${count}`;
  }));
  const dialog = document.getElementById('room-dialog');
  document.querySelectorAll('[data-detail]').forEach(button => button.addEventListener('click', () => {
    const room = rooms[Number(button.dataset.detail)];
    document.getElementById('dialog-title').textContent = room.name;
    document.getElementById('dialog-description').textContent = room.description;
    const img = document.getElementById('dialog-image');img.src='assets/'+room.image;img.alt=room.name;
    document.getElementById('dialog-source').href=room.href;
    document.getElementById('dialog-booking').href=room.booking;
    dialog.showModal();
  }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {if (event.target === dialog) {const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
}
