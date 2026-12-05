const project = document.querySelector('#project');
const details = document.querySelector('#details');
const email = document.querySelector('#email');
const prompts = {
  'Угловая кухня': 'Длину обеих стен, высоту потолка, расположение воды и список техники.',
  'Прямая кухня': 'Длину стены, расположение розеток и воды, размеры техники.',
  'Шкаф-купе': 'Ширину, высоту и глубину проёма, пожелания к полкам и штангам.',
  'Прихожая': 'Размеры стены, место для обуви, верхней одежды и сиденья.',
};

function updateBrief() {
  const type = project.value;
  details.textContent = prompts[type];
  const subject = encodeURIComponent('Мебель на заказ: ' + type);
  const body = encodeURIComponent('Привет! Хочу обсудить заказ: ' + type +
    '.\nРазмеры и пожелания:\n\nПодскажите, пожалуйста, с чего начать?');
  email.href = 'mailto:dom_mebeli159@mail.ru?subject=' + subject + '&body=' + body;
}

project.addEventListener('change', updateBrief);
for (const link of document.querySelectorAll('[data-project]')) {
  link.addEventListener('click', () => {
    project.value = link.dataset.project;
    updateBrief();
  });
}
updateBrief();
