// === State ===______________________________________<<<<<<
let bank = []; // all numbers user has entered
let odd = []; // odd numbers sorted
let even = []; // even numbers sorted

// === Functions ===____________________________________<<<<<<
//ADD NUMBER TO BANK
function addNumber(n) {
  bank.push(n);
  render();
}
//SORT ONE NUMBER
function sortOne() {
  if (bank.length === 0) return;

  const n = bank.shift();
  if (n % 2 === 0) {
    even.push(n);
  } else {
    odd.push(n);
  }

  render();
}
//SORT ALL NUMBERS
function sortAll() {
  while (bank.length > 0) {
    sortOne(); // reuse logic
  }
}
// === Components ===___________________________________<<<<<<
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Enter a number:
      <input name="value" type="number" required />
    </label>
    <button>Add number</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);
    const n = Number(data.get("value"));
    addNumber(n);
  });

  return $form;
}
// ==== Number List Component =====________________________<<<<<<
function NumberList(title, numbers) {
  const $section = document.createElement("section");

  const $h2 = document.createElement("h2");
  $h2.textContent = title;

  const $list = document.createElement("p");
  $list.textContent = numbers.join(", ");

  $section.append($h2, $list);
  return $section;
}
// ==== Sort Buttons =======_______________________________<<<<<<
function SortButtons() {
  const $div = document.createElement("div");

  const $one = document.createElement("button");
  $one.textContent = "Sort 1";
  $one.addEventListener("click", sortOne);

  const $all = document.createElement("button");
  $all.textContent = "Sort All";
  $all.addEventListener("click", sortAll);

  $div.append($one, $all);
  return $div;
}
// ==== RENDER FUNCTION =======______________________________<<<<<<
function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = ""; // clear everything

  $app.append(
    NumberForm(),
    SortButtons(),
    NumberList("Number Bank", bank),
    NumberList("Odd Numbers", odd),
    NumberList("Even Numbers", even),
  );
}
render();
