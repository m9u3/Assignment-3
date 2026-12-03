/********* create variables *********/

let dailyRate = 35;
let dayCounter = 0;

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");

const clearButton = document.getElementById("clear-button");
const full = document.getElementById("full");
const half = document.getElementById("half");
const calculatedCost = document.getElementById("calculated-cost");

/********* colour change days of week *********/

monday.addEventListener("click", function () {
  if (!monday.classList.contains("clicked")) {
    monday.classList.add("clicked");
    dayCounter++;
    calculateCost();
  }
});

tuesday.addEventListener("click", function () {
  if (!tuesday.classList.contains("clicked")) {
    tuesday.classList.add("clicked");
    dayCounter++;
    calculateCost();
  }
});

wednesday.addEventListener("click", function () {
  if (!wednesday.classList.contains("clicked")) {
    wednesday.classList.add("clicked");
    dayCounter++;
    calculateCost();
  }
});

thursday.addEventListener("click", function () {
  if (!thursday.classList.contains("clicked")) {
    thursday.classList.add("clicked");
    dayCounter++;
    calculateCost();
  }
});

friday.addEventListener("click", function () {
  if (!friday.classList.contains("clicked")) {
    friday.classList.add("clicked");
    dayCounter++;
    calculateCost();
  }
});

/********* clear days *********/

clearButton.addEventListener("click", function () {
  monday.classList.remove("clicked");
  tuesday.classList.remove("clicked");
  wednesday.classList.remove("clicked");
  thursday.classList.remove("clicked");
  friday.classList.remove("clicked");

  dayCounter = 0;
  calculatedCost.innerHTML = 0;
});

/********* change rate *********/

half.addEventListener("click", function () {
  dailyRate = 20;

  half.classList.add("clicked");
  full.classList.remove("clicked");

  calculateCost();
});

full.addEventListener("click", function () {
  dailyRate = 35;

  full.classList.add("clicked");
  half.classList.remove("clicked");

  calculateCost();
});

/********* calculate *********/

function calculateCost() {
  calculatedCost.innerHTML = dayCounter * dailyRate;
}
