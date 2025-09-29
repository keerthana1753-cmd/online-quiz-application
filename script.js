// Questions (you can replace or fetch from Open Trivia DB)
const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    answers: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
    correct: 1
  },
  {
    question: "What does HTML stand for?",
    answers: ["HyperText Markup Language", "Hyper Trainer Marking Language", "HyperText Marketing Language", "HyperText Markup Leveler"],
    correct: 0
  }
  
];

let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const feedbackEl = document.getElementById("feedback");
const timerEl = document.getElementById("time");
const scoreContainer = document.getElementById("score-container");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function startQuiz() {
  currentIndex = 0;
  score = 0;
  scoreContainer.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  let q = questions[currentIndex];
  questionEl.textContent = q.question;

  q.answers.forEach((ans, index) => {
    const li = document.createElement("li");
    li.textContent = ans;
    li.addEventListener("click", () => selectAnswer(index, li));
    answersEl.appendChild(li);
  });

  startTimer();
}

function resetState() {
  nextBtn.disabled = true;
  feedbackEl.textContent = "";
  answersEl.innerHTML = "";
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = timeLeft;
}

function selectAnswer(index, li) {
  const q = questions[currentIndex];
  clearInterval(timer);

  if (index === q.correct) {
    li.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    score++;
  } else {
    li.classList.add("wrong");
    feedbackEl.textContent = "Wrong!";
    // highlight correct answer
    answersEl.children[q.correct].classList.add("correct");
  }

  // Disable further clicks
  for (let option of answersEl.children) {
    option.style.pointerEvents = "none";
  }

  nextBtn.disabled = false;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      feedbackEl.textContent = "Time's up!";
      const q = questions[currentIndex];
      answersEl.children[q.correct].classList.add("correct");
      for (let option of answersEl.children) {
        option.style.pointerEvents = "none";
      }
      nextBtn.disabled = false;
    }
  }, 1000);
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  document.getElementById("quiz").classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  scoreEl.textContent = `${score} out of ${questions.length}`;
}

restartBtn.addEventListener("click", startQuiz);

// Start quiz initially
startQuiz();
