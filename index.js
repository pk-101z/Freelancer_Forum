/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === Helper: Make one random freelancer ===
function randomFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate = Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min;

  return { name, occupation, rate };
}

// === State: Generate all freelancers ===
const freelancers = Array.from({ length: NUM_FREELANCERS }, randomFreelancer);

// === Average component ===
function average(freelancers) {

let total = 0
for (i = 0; i < freelancers.length; i++){
  total = total + freelancers[i].rate
}
 
  const avg = total / freelancers.length;

  const $p = document.createElement("p");
  $p.textContent = `Average rate: $${avg.toFixed(2)}`;
  return $p;
}

// === Row for one freelancer ===
function FreelanceRow({ name, occupation, rate }) {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>$${rate}</td>
  `;
  return $tr;
}

// === All rows ===
function FreelanceRows(freelancers) {
  const $tbody = document.createElement("tbody");
  const $rows = freelancers.map(FreelanceRow);
  $tbody.replaceChildren(...$rows);
  return $tbody;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <div id="average"></div>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="Rows"></tbody>
    </table>
  `;

  $app.querySelector("#average").replaceWith(average(freelancers));
  $app.querySelector("#Rows").replaceWith(FreelanceRows(freelancers));
}

render();