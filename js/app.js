import {
  calc,
  getRandomNumber,
  getRandomNumberArray,
  readyRandomNumbers,
} from "./functions.js";
import { mathSigns } from "./constants.js";

import {
  grid,
  correctCountEl,
  wrongCountEl,
  timerEl,
  questionEl,
} from "./html-elements.js";

let correctCount = 0;
let wrongCount = 0;
let timerInterval;

let currentResult = null;

function clearGrid() {
  grid.innerHTML = "";
}

function createGrid(readyArray, result) {
  clearGrid();

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const index = i * 4 + j;
      const number = readyArray[index];

      const cell = document.createElement("div");
      cell.classList.add(
        "w-20",
        "h-20",
        "flex",
        "items-center",
        "justify-center",
        "text-2xl",
        "font-bold",
        "cursor-pointer",
        "select-none",
        "transition-colors",
        "duration-300"
      );

      if ((i + j) % 2 === 0) {
        cell.classList.add("bg-yellow-300", "text-blue-600");
      } else {
        cell.classList.add("bg-blue-500", "text-yellow-300");
      }

      cell.textContent = number;

      cell.addEventListener("click", () => {
        if (number === result) {
          correctCount++;
        } else {
          wrongCount++;
        }
        updateCounters();
        generateQuestion();
      });

      grid.appendChild(cell);
    }
  }
}

function updateCounters() {
  correctCountEl.textContent = correctCount;
  wrongCountEl.textContent = wrongCount;
}

function generateQuestion() {
  clearInterval(timerInterval);
  timerEl.textContent = "8s";
  let a = getRandomNumber(9);
  let b = getRandomNumber(9);
  const signIndex = getRandomNumber(mathSigns.length);
  const sign = mathSigns[signIndex];

  if (sign === "/") {
    while (b === 0 || a < b || a % b !== 0) {
      a = getRandomNumber(9);
      b = getRandomNumber(9);
    }
  }

  currentResult = calc(`${a} ${sign} ${b}`);
  questionEl.textContent = `${a} x ${b}`;
  questionEl.textContent = `${a} ${sign} ${b}`;

  const array = getRandomNumberArray(16, currentResult);
  const readyArray = readyRandomNumbers(array, currentResult);

  createGrid(readyArray, currentResult);
  updateCounters();

  startTimer();
}

function startTimer() {
  let timeLeft = 8;
  timerEl.textContent = `${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      wrongCount++;
      updateCounters();
      generateQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  startTimer();
}

generateQuestion();
