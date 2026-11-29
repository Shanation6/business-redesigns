'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
const form=document.querySelector('#quote-form'),service=document.querySelector('#service'),area=document.querySelector('#area'),price=document.querySelector('#price'),note=document.querySelector('#quote-note'),request=document.querySelector('#request');
function update(){try{const amount=CleanQuote.estimate(service.value,area.value);price.textContent='от '+new Intl.NumberFormat('ru-RU').format(amount)+' ₽';note.textContent=amount===10000?'Учтён минимальный заказ на уборку — 10 000 ₽.':'Нижняя граница по площади. Итог — после осмотра.';}catch{price.textContent='Укажите площадь';note.textContent='Нужна площадь больше нуля.';}}
form.addEventListener('input',update);form.addEventListener('change',update);
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{service.value=link.dataset.service;update();}));
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const text=`Интересует уборка: ${service.selectedOptions[0].textContent}.\nПлощадь: ${area.value} м².\nОриентир по прайсу: ${price.textContent}.\nПрошу уточнить состав работ, окончательную стоимость и доступную дату.\nЗапрос подготовлен в демонстрационной версии сайта.`;document.querySelector('#request-text').textContent=text;document.querySelector('#email-request').href='mailto:info@zolushka-yar.ru?subject='+encodeURIComponent('Уточнение стоимости уборки')+'&body='+encodeURIComponent(text);form.hidden=true;request.hidden=false;request.focus();});
document.querySelector('#edit-request').addEventListener('click',()=>{request.hidden=true;form.hidden=false;service.focus();});
document.querySelector('#compare').addEventListener('input',e=>document.querySelector('.comparison').style.setProperty('--position',e.target.value+'%'));
update();
