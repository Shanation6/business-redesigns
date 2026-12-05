const comparison = document.querySelector(".comparison");
const control = document.querySelector(".control");
const reveal = document.querySelector("#reveal");

function updateComparison() {
  const before = Number(reveal.value);
  comparison.style.setProperty("--reveal", `${before}%`);
  reveal.setAttribute("aria-valuetext", `До: ${before}%, после: ${100 - before}%`);
}

updateComparison();
comparison.classList.add("interactive");
control.hidden = false;
reveal.addEventListener("input", updateComparison);
