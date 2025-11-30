let saveEl = document.getElementById("save-el");
let countEl = document.getElementById("count-el");
let totCountEl = document.getElementById("total");
let count = 0;
let totCount = 0;

function increment() {
  count += 1;
  totCount += 1;
  countEl.textContent = count;
}

function save() {
  let countStr = count + " - ";
  saveEl.textContent += countStr;
  count = 0;
  countEl.textContent = 0;
  totCountEl.textContent = "Total count: " + totCount;
}
