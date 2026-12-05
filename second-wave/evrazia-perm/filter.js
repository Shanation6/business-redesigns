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


const phrases = {
  en: ['Hello!', 'Хэллоу!', 'angliskogo'],
  de: ['Hallo!', 'Халло!', 'nemeckogo'],
  es: ['¡Hola!', 'Ола!', 'ispanskogo'],
  ja: ['こんにちは', 'Коннитива!', 'yaponskogo'],
  zh: ['你好', 'Nǐ hǎo!', 'kitaskogo'],
  ko: ['안녕하세요', 'Аннёнхасэё!', 'koreiskogo'],
};

const picker = document.querySelector('.phrase-picker');
const phraseText = document.querySelector('#phrase-text');
const phraseLang = document.querySelector('#phrase-lang');
const pronunciation = document.querySelector('#phrase-pronunciation');
const course = document.querySelector('#phrase-course');
picker.hidden = false;
picker.addEventListener('click', event => {
  const button = event.target.closest('button[data-phrase]');
  if (!button) return;
  const language = button.dataset.phrase;
  const [text, reading, slug] = phrases[language];
  for (const option of picker.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  phraseLang.textContent = button.textContent;
  phraseText.lang = language;
  phraseText.textContent = text;
  pronunciation.textContent = reading + ' · Привет!';
  course.href = 'https://evrazia-perm.ru/kursy-' + slug + '-yazyka/';
});
