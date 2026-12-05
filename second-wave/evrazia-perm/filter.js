const filter = document.querySelector('.filter');
const courses = Array.from(document.querySelectorAll('[data-course]'));
const status = document.getElementById('course-status');

filter.hidden = false;
filter.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filter.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const course of courses) {
    course.hidden = selected.dataset.filter !== 'all' && course.dataset.course !== selected.dataset.filter;
  }
  status.textContent = `Показано языков: ${courses.filter(course => !course.hidden).length}`;
});
