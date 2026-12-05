const matcher = document.querySelector('.matcher');
const choices = Array.from(matcher.querySelectorAll('input[name="stay"]'));
const matches = Array.from(matcher.querySelectorAll('[data-match]'));

function showMatch(choice) {
  for (const match of matches) {
    match.hidden = match.dataset.match !== choice.value;
  }
}

showMatch(choices.find(choice => choice.checked));
matcher.addEventListener('change', event => showMatch(event.target));
matcher.hidden = false;
