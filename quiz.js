// --- Global variables ---
let score = 0;
let timerId;
let timeLeft = 10;
let currentQuestion;
let startTime;

// --- Returning function for scoring ---
function multiplier(factor) {
  return function(points) {
    return points * factor;
  };
}
const doublePoints = multiplier(2); // score booster

// --- Generate a random math question ---
function generateQuestion() {
  let a = Math.floor(Math.random() * 10) + 1;
  let b = Math.floor(Math.random() * 10) + 1;
  let questionText = `${a} + ${b}`;
  let answer = a + b;
  return { questionText, answer };
}

// --- Callback checker ---
function checkAnswer(userInput, correctAnswer, callback) {
  let isCorrect = Number(userInput) === correctAnswer;
  let points = isCorrect ? doublePoints(5) : 0;
  callback(isCorrect, points);
}

// --- Callback handler (implementation) ---
function showResult(isCorrect, points) {
  if (isCorrect) {
    resultEl.textContent = `✅ Correct! You earned ${points} points.`;
    score += points;
  } else {
    resultEl.textContent = `❌ Wrong answer!`;
  }
  scoreEl.textContent = `Score: ${score}`;
}

// --- DOM elements ---
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submit");
const startBtn = document.getElementById("start");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");

// --- Timer ---
function startTimer() {
  timeLeft = 10;
  timerEl.textContent = `Time: ${timeLeft}`;
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      resultEl.textContent = "⏰ Time's up!";
      answerEl.disabled = true;
      submitBtn.disabled = true;
    }
  }, 1000);
}

// --- Start the quiz ---
startBtn.addEventListener("click", () => {
  currentQuestion = generateQuestion();
  questionEl.textContent = `Solve: ${currentQuestion.questionText}`;
  resultEl.textContent = "";
  answerEl.disabled = false;
  submitBtn.disabled = false;
  answerEl.value = "";
  answerEl.focus();
  startTimer();
});

// --- Submit answer ---
submitBtn.addEventListener("click", () => {
  checkAnswer(answerEl.value, currentQuestion.answer, showResult);
  answerEl.value = "";
  answerEl.focus();
  // Generate next question automatically
  currentQuestion = generateQuestion();
  questionEl.textContent = `Solve: ${currentQuestion.questionText}`;
  startTimer();
});
