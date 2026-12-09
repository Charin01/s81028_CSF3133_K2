const questions = [
  {
    question: "Which HTML tag is used to link an external CSS file?",
    options: ["<script>", "<link>", "<style>", "<css>"],
    answer: "<link>"
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: "font-size"
  },
  {
    question: "Which method selects an element by its ID in JavaScript?",
    options: [
      "document.querySelectorAll()",
      "document.getElementByClass()",
      "document.getElementById()",
      "document.findById()"
    ],
    answer: "document.getElementById()"
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["var", "let", "int", "define"],
    answer: "let"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;

const quizSection = document.getElementById("quiz-section");
const questionCounter = document.getElementById("question-counter");
const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackDisplay = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const scoreFooter = document.getElementById("score-footer");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function shuffleQuestions() {
  shuffledQuestions = [...questions];
  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timerDisplay.textContent = `Time left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      answered = true;
      submitBtn.disabled = true;
      nextBtn.classList.remove("hidden");
      disableOptions();

      const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
      feedbackDisplay.textContent = `Time's up! Correct answer: ${correctAnswer}`;
      feedbackDisplay.className = "feedback incorrect";
    }
  }, 1000);
}

function displayQuestion() {
  answered = false;
  feedbackDisplay.textContent = "";
  feedbackDisplay.className = "feedback";
  submitBtn.disabled = false;
  nextBtn.classList.add("hidden");

  const currentQ = shuffledQuestions[currentQuestionIndex];
  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionText.textContent = currentQ.question;
  optionsContainer.innerHTML = "";

  currentQ.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "option";
    radio.value = option;
    radio.id = `option-${index}`;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(option));
    optionsContainer.appendChild(label);
  });

  startTimer();
}

function disableOptions() {
  const radios = optionsContainer.querySelectorAll('input[name="option"]');
  radios.forEach((radio) => {
    radio.disabled = true;
  });
}

function checkAnswer() {
  if (answered) return;

  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    feedbackDisplay.textContent = "Please select an answer first.";
    feedbackDisplay.className = "feedback incorrect";
    return;
  }

  clearInterval(timerInterval);
  answered = true;
  disableOptions();
  submitBtn.disabled = true;
  nextBtn.classList.remove("hidden");

  const currentQ = shuffledQuestions[currentQuestionIndex];
  if (selected.value === currentQ.answer) {
    score++;
    feedbackDisplay.textContent = "Correct!";
    feedbackDisplay.className = "feedback correct";
  } else {
    feedbackDisplay.textContent = `Incorrect! Correct answer: ${currentQ.answer}`;
    feedbackDisplay.className = "feedback incorrect";
  }
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    clearInterval(timerInterval);
    quizSection.classList.add("hidden");
    scoreFooter.classList.remove("hidden");
    scoreText.textContent = `Quiz Finished! Your Score: ${score} / ${shuffledQuestions.length}`;
  }
}

function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  scoreFooter.classList.add("hidden");
  quizSection.classList.remove("hidden");

  shuffleQuestions();
  displayQuestion();
}

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

startQuiz();