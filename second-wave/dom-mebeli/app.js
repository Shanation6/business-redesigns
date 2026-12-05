const project = document.querySelector('#project');
const details = document.querySelector('#details');
const email = document.querySelector('#email');
const sketch = document.querySelector('.drawing');
const span = document.querySelector('#span');
const dimension = document.querySelector('#dimension');
const widthValue = document.querySelector('#width-value');
const drawingName = document.querySelector('#drawing-name');
const kinds = {
  'Угловая кухня': 'corner',
  'Прямая кухня': 'straight',
  'Шкаф-купе': 'wardrobe',
  'Прихожая': 'hall',
};
const prompts = {
  'Угловая кухня': 'Длину обеих стен, высоту потолка, расположение воды и список техники.',
  'Прямая кухня': 'Длину стены, расположение розеток и воды, размеры техники.',
  'Шкаф-купе': 'Ширину, высоту и глубину проёма, пожелания к полкам и штангам.',
  'Прихожая': 'Размеры стены, место для обуви, верхней одежды и сиденья.',
};

function updateBrief() {
  const type = project.value;
  const width = Number(span.value);
  const measurement = width + ' см';
  sketch.dataset.kind = kinds[type];
  sketch.style.setProperty('--sketch-width', (32 + (width - 120) / 360 * 58) + '%');
  drawingName.textContent = type;
  dimension.textContent = measurement;
  widthValue.textContent = measurement;
  span.setAttribute('aria-valuetext', measurement);
  details.textContent = prompts[type];
  const subject = encodeURIComponent('Мебель на заказ: ' + type);
  const body = encodeURIComponent('Привет! Хочу обсудить заказ: ' + type +
    '.\nПримерная ширина по основной стене: ' + measurement +
    '.\nДругие размеры и пожелания:\n\nПодскажите, пожалуйста, с чего начать?');
  email.href = 'mailto:dom_mebeli159@mail.ru?subject=' + subject + '&body=' + body;
}

project.addEventListener('change', updateBrief);
span.addEventListener('input', updateBrief);
for (const link of document.querySelectorAll('[data-project]')) {
  link.addEventListener('click', () => {
    project.value = link.dataset.project;
    updateBrief();
  });
}
updateBrief();
