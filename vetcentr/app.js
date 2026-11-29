const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
const direction=document.querySelector('#direction');
const guidance={
'Терапия':['Первичный приём терапевта','Позвоните администратору и расскажите, с каким вопросом обращаетесь. Время приёма и подготовку уточнят в клинике.'],
'Диагностика':['Обсудите необходимое исследование','Уточните доступность УЗИ, рентгена или лабораторного исследования. Подготовку определяет врач с учётом конкретного обследования.'],
'Хирургия и ортопедия':['Запись к профильному специалисту','Приём узких специалистов ведётся по предварительной записи. Уточните расписание и возьмите имеющиеся заключения и результаты исследований.'],
'Офтальмология':['Уточните приём офтальмолога','Свяжитесь с администратором для предварительной записи. Возьмите результаты предыдущих обследований, если они есть.'],
'Стоматология':['Согласуйте осмотр питомца','Позвоните, чтобы обсудить обращение и договориться о первичном осмотре. Состав помощи и стоимость уточняются в клинике.'],
'Стационар и интенсивная терапия':['Свяжитесь с клиникой по телефону','Опишите ситуацию администратору и уточните порядок обращения. Возможность размещения и условия определяются клиникой.']};
function updateDirection(){const [title,copy]=guidance[direction.value];document.querySelector('#result-title').textContent=title;document.querySelector('#result-copy').textContent=copy}
direction.addEventListener('change',updateDirection);
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{direction.value=button.dataset.service;updateDirection();document.querySelector('#appointment').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});direction.focus({preventScroll:true})}));
