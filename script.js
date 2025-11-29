// ========= QUESTION POOL (50) =========
const questionsPool = [
  // HTML (15)
  { q: "What does HTML stand for?", o: ["HyperText Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"], a: 0 },
  { q: "Which tag creates the largest heading?", o: ["<h6>", "<head>", "<h1>", "<title>"], a: 2 },
  { q: "Which HTML element contains page metadata?", o: ["<meta>", "<head>", "<title>", "<body>"], a: 1 },
  { q: "Which tag inserts an image?", o: ["<picture>", "<img>", "<image>", "<src>"], a: 1 },
  { q: "Which attribute specifies image URL?", o: ["href", "src", "alt", "link"], a: 1 },
  { q: "Which tag creates a hyperlink?", o: ["<a>", "<link>", "<href>", "<url>"], a: 0 },
  { q: "Which tag is used for list items?", o: ["<li>", "<item>", "<ul>", "<ol>"], a: 0 },
  { q: "Which tag defines a table row?", o: ["<tr>", "<td>", "<th>", "<row>"], a: 0 },
  { q: "Which tag defines a line break?", o: ["<break>", "<lb>", "<br>", "<newline>"], a: 2 },
  { q: "Which tag defines a paragraph?", o: ["<para>", "<p>", "<text>", "<pg>"], a: 1 },
  { q: "Which tag is used for bold text (not semantic)?", o: ["<strong>", "<b>", "<em>", "<bold>"], a: 1 },
  { q: "Which tag is used for italic text?", o: ["<i>", "<italic>", "<it>", "<em>"], a: 0 },
  { q: "Which tag defines an unordered list?", o: ["<ol>", "<ul>", "<list>", "<menu>"], a: 1 },
  { q: "Where should the <title> tag be placed?", o: ["In <body>", "In <head>", "In <footer>", "Anywhere"], a: 1 },
  { q: "How do you write an HTML comment?", o: ["// comment", "<!-- comment -->", "# comment", "/* comment */"], a: 1 },

  // CSS (15)
  { q: "What does CSS stand for?", o: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Styling System", "Colorful Style Syntax"], a: 1 },
  { q: "Which property changes text color?", o: ["font-color", "color", "text-color", "fgcolor"], a: 1 },
  { q: "Which property changes background color?", o: ["bgcolor", "background", "background-color", "back-color"], a: 2 },
  { q: "Which property changes font size?", o: ["font-style", "text-size", "font-size", "size"], a: 2 },
  { q: "Which selector targets id='main'?", o: [".main", "#main", "main", "*main"], a: 1 },
  { q: "Which selector targets class='btn'?", o: ["#btn", ".btn", "btn", "*btn"], a: 1 },
  { q: "Which property adds space outside a box?", o: ["padding", "margin", "border", "gap"], a: 1 },
  { q: "Which property adds space inside a box?", o: ["padding", "margin", "border", "gap"], a: 0 },
  { q: "Which declaration creates a flex container?", o: ["flex: container", "display: flex", "position: flex", "flex-box: on"], a: 1 },
  { q: "Which value hides an element but keeps its space?", o: ["display: none", "visibility: hidden", "opacity: 0", "hidden: true"], a: 1 },
  { q: "Which value fully removes an element from layout?", o: ["display: none", "visibility: hidden", "opacity: 0", "hidden: true"], a: 0 },
  { q: "Which property rounds the corners of a box?", o: ["corner-radius", "border-style", "border-radius", "round-corners"], a: 2 },
  { q: "Which property sets the font family?", o: ["font", "font-family", "typeface", "font-name"], a: 1 },
  { q: "Which property aligns text horizontally?", o: ["text-align", "align-text", "justify-content", "align-items"], a: 0 },
  { q: "Which unit is relative to the root font size?", o: ["px", "em", "rem", "%"], a: 2 },

  // JavaScript (20)
  { q: "What is the correct JavaScript file extension?", o: [".js", ".java", ".jss", ".script"], a: 0 },
  { q: "Which HTML tag is used to include JavaScript?", o: ["<javascript>", "<js>", "<script>", "<code>"], a: 2 },
  { q: "How do you write a single-line comment in JS?", o: ["<!-- comment -->", "# comment", "// comment", "/* comment */"], a: 2 },
  { q: "How do you create a function in JavaScript?", o: ["function myFunc()", "func myFunc()", "def myFunc()", "create myFunc()"], a: 0 },
  { q: "How do you call a function named myFunc?", o: ["call myFunc", "myFunc()", "run myFunc", "myFunc;"], a: 1 },
  { q: "Which symbol is used for strict equality?", o: ["==", "===", "=", "!="], a: 1 },
  { q: "Which method adds an element to the end of an array?", o: ["push()", "pop()", "shift()", "unshift()"], a: 0 },
  { q: "Which method removes the last element of an array?", o: ["pop()", "push()", "shift()", "slice()"], a: 0 },
  { q: "Arrays in JavaScript are indexed starting from:", o: ["1", "0", "-1", "any"], a: 1 },
  { q: "Which method converts a string to uppercase?", o: ["upper()", "toUpperCase()", "toUpper()", "uppercase()"], a: 1 },
  { q: "Which keyword declares a block-scoped variable?", o: ["var", "let", "scope", "def"], a: 1 },
  { q: "Which object is used to log messages to the console?", o: ["window", "document", "console", "log"], a: 2 },
  { q: "How do you access an element with id='title'?", o: ["getElement('title')", "document.title", "document.getElementById('title')", "title.get()"], a: 2 },
  { q: "What is the result of typeof []?", o: ["'array'", "'object'", "'list'", "'[]'"], a: 1 },
  { q: "Which statement runs code only if a condition is true?", o: ["for", "while", "if", "switch"], a: 2 },
  { q: "Which method executes a function for each array element?", o: ["forEach()", "loop()", "each()", "mapOf()"], a: 0 },
  { q: "Which keyword stops a loop immediately?", o: ["stop", "end", "break", "returnLoop"], a: 2 },
  { q: "Which operator is used to concatenate strings?", o: ["+", "&", ".", ","], a: 0 },
  { q: "Which value represents 'no value' but is defined?", o: ["undefined", "null", "false", "NaN"], a: 1 },
  { q: "Which function parses a string to an integer?", o: ["Number()", "parseInt()", "int()", "toInt()"], a: 1 }
];


let quizQuestions = [];
let currentIndex = 0;
let userAnswers = []; // store selected option index or null
let timer = null;
let timeLeft = 20 * 60; // 20 minutes in seconds
const PASS_PERCENT = 80;


const landing = document.getElementById("landing");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCounterEl = document.getElementById("question-counter");
const progressTextEl = document.getElementById("progress-text");
const questionTextEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");

const resHeadline = document.getElementById("result-headline");
const resDesc = document.getElementById("result-desc");
const resTotal = document.getElementById("res-total");
const resCorrect = document.getElementById("res-correct");
const resPercent = document.getElementById("res-percent");


startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", () => changeQuestion(-1));
nextBtn.addEventListener("click", () => changeQuestion(1));
submitBtn.addEventListener("click", finishQuiz);
restartBtn.addEventListener("click", restartQuiz);


function startQuiz() {
  
  quizQuestions = shuffle([...questionsPool]).slice(0, 15);
  currentIndex = 0;
  userAnswers = Array(quizQuestions.length).fill(null);
  timeLeft = 20 * 60;

  document.getElementById("stat-questions").textContent = quizQuestions.length;

  showSection(quiz);
  startTimer();
  renderQuestion();
}

function renderQuestion() {
  const qObj = quizQuestions[currentIndex];

  questionCounterEl.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;

  const answeredCount = userAnswers.filter(x => x !== null).length;
  progressTextEl.textContent = `Answered: ${answeredCount}/${quizQuestions.length}`;

  questionTextEl.textContent = qObj.q;

  optionsEl.innerHTML = "";
  qObj.o.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.dataset.index = idx;

    const badge = document.createElement("span");
    badge.className = "option-badge";
    badge.textContent = String.fromCharCode(65 + idx);

    const label = document.createElement("span");
    label.textContent = opt;

    btn.appendChild(badge);
    btn.appendChild(label);

    if (userAnswers[currentIndex] === idx) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", () => selectOption(idx));
    optionsEl.appendChild(btn);
  });

  prevBtn.disabled = currentIndex === 0;

  if (currentIndex === quizQuestions.length - 1) {
    nextBtn.textContent = "Next";
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.textContent = "Next";
    submitBtn.classList.add("hidden");
  }
}

function selectOption(idx) {
  userAnswers[currentIndex] = idx;
  Array.from(optionsEl.children).forEach(btn => {
    btn.classList.toggle("selected", parseInt(btn.dataset.index, 10) === idx);
  });

  const answeredCount = userAnswers.filter(x => x !== null).length;
  progressTextEl.textContent = `Answered: ${answeredCount}/${quizQuestions.length}`;
}

function changeQuestion(step) {
  const newIndex = currentIndex + step;
  if (newIndex < 0 || newIndex >= quizQuestions.length) return;
  currentIndex = newIndex;
  renderQuestion();
}

function startTimer() {
  updateTimerDisplay();
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  timerEl.textContent = `${m.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}`;
}

function finishQuiz() {
  if (timer) clearInterval(timer);

  let correct = 0;
  quizQuestions.forEach((q, i) => {
    if (userAnswers[i] === q.a) correct++;
  });

  const total = quizQuestions.length;
  const percent = Math.round((correct / total) * 100);
  const passed = percent >= PASS_PERCENT;

  resHeadline.textContent = passed ? "Congratulations, you passed!" : "Keep practicing!";
  resDesc.textContent = passed
    ? "You met the pass score for this batch. Great job on your HTML, CSS and JavaScript fundamentals."
    : "You did not reach the pass score this time. Review the basics and try again.";

  resTotal.textContent = total;
  resCorrect.textContent = correct;
  resPercent.textContent = percent + "%";

  showSection(result);
}

function restartQuiz() {
  if (timer) clearInterval(timer);
  showSection(landing);
}

function showSection(sectionEl) {
  [landing, quiz, result].forEach(sec => {
    sec.classList.add("hidden");
    sec.classList.remove("active");
  });
  sectionEl.classList.remove("hidden");
  sectionEl.classList.add("active");
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
