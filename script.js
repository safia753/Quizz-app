function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let user = { name, email, password };
  localStorage.setItem(email, JSON.stringify(user));
  alert("Signup successful!");
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let storedUser = localStorage.getItem(email);
  if (!storedUser) {
    alert("User not found!");
    return;
  }

  let user = JSON.parse(storedUser);
  if (user.password === password) {
    alert("Welcome, " + user.name + "!");
  } else {
    alert("Wrong password!");
  }
}
// ==== 30 QUESTIONS ====
let questions = [
  { q: "What is your Web Development Teacher Name?", options: ["Minahil irfan", "Iqra", "sadaf", "safia"], answer: "Minahil irfan" },
  { q: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: "4" },
  { q: "HTML stands for?", options: ["Hyper Text Markup Language", "High Transfer Markup Language", "Hyperlink Text Management Language", "None"], answer: "Hyper Text Markup Language" },
  { q: "CSS is used for?", options: ["Styling", "Programming", "Database", "None"], answer: "Styling" },
  { q: "JS stands for?", options: ["JavaSource", "JavaScript", "JustScript", "JumboScript"], answer: "JavaScript" },
  { q: "How to add Coments in JS?", options: ["//hellow world//", "//Hello World", "/*Hello World*/", "//*Hello World *//"], answer: "//Hello World" },
  { q: "JS is a?", options: ["Programing Language", "Cascading style sheet", "None of Above", "Hyper text markeup language"], answer: "Programing Language" },
  { q: "How to call an id from HTML?", options: ["getelementbyid", "document.getElementById", "get.ElementByClass", "get.ByelmentName"], answer: "document.getElementById" },
  { q: "H2O is?", options: ["Water", "Oxygen", "Hydrogen", "Helium"], answer: "Water" },
  { q: "Sun rises in?", options: ["East", "West", "North", "South"], answer: "East" },
  // Duplicate to make 30 questions for demo
];
while (questions.length < 30) {
  questions.push(...questions.slice(0, 30 - questions.length));
}

let currentQ = 0;
let score = 0;
let answers = JSON.parse(localStorage.getItem("quizAnswers") || "[]");
let timer;

// ==== Show Question ====
function showQuestion() {
  let container = document.getElementById("question-container");
  let q = questions[currentQ];
  
  container.innerHTML = `<h3>Q${currentQ+1}. ${q.q}</h3>` +
    q.options.map(opt => 
      `<label>
        <input type="radio" name="option" value="${opt}" ${answers[currentQ] === opt ? 'checked' : ''}>
        ${opt}
      </label>`
    ).join("");
  
  document.getElementById("prev-btn").style.display = currentQ === 0 ? "none" : "inline-block";
  document.getElementById("next-btn").style.display = currentQ === questions.length-1 ? "none" : "inline-block";
  document.getElementById("submit-btn").style.display = currentQ === questions.length-1 ? "inline-block" : "none";
}

// ==== Save Answer ====
function saveAnswer() {
  let selected = document.querySelector('input[name="option"]:checked');
  if (selected) {
    answers[currentQ] = selected.value;
    localStorage.setItem("quizAnswers", JSON.stringify(answers));
  }
}

// ==== Next / Prev ====
function nextQuestion() {
  saveAnswer();
  if (currentQ < questions.length-1) {
    currentQ++;
    showQuestion();
  }
}
function prevQuestion() {
  saveAnswer();
  if (currentQ > 0) {
    currentQ--;
    showQuestion();
  }
}

// ==== Timer ====
function startTimer(duration) {
  let timerDisplay = document.getElementById("timer");
  let seconds = duration;
  timer = setInterval(() => {
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;
    timerDisplay.textContent = `${min}:${sec < 10 ? '0'+sec : sec}`;
    seconds--;
    if (seconds < 0) {
      clearInterval(timer);
      finishQuiz();
    }
  }, 1000);
}

// ==== Finish Quiz ====
function finishQuiz() {
  saveAnswer();
  clearInterval(timer);
  score = answers.reduce((acc, ans, index) => {
    return acc + (ans === questions[index].answer ? 1 : 0);
  }, 0);
  
  let percentage = ((score / questions.length) * 100).toFixed(2);
  
  // Store attempt
  let attempts = JSON.parse(localStorage.getItem("quizAttempts") || "[]");
  attempts.push({
    date: new Date().toLocaleString(),
    score,
    percentage
  });
  localStorage.setItem("quizAttempts", JSON.stringify(attempts));
  localStorage.removeItem("quizAnswers");
  
  // Show results
  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("result-container").style.display = "block";
  document.getElementById("score").textContent = `Score: ${score} / ${questions.length}`;
  document.getElementById("percentage").textContent = `Percentage: ${percentage}%`;
  
  let pastList = document.getElementById("past-attempts");
  pastList.innerHTML = attempts.map(a => 
    `<li>${a.date} - Score: ${a.score}/${questions.length} (${a.percentage}%)</li>`
  ).join("");
}

// ==== Restart ====
function restartQuiz() {
  currentQ = 0;
  score = 0;
  answers = [];
  localStorage.removeItem("quizAnswers");
  document.getElementById("result-container").style.display = "none";
  document.getElementById("quiz-container").style.display = "block";
  startQuiz();
}

// ==== Start Quiz ====
function startQuiz() {
  showQuestion();
  startTimer(30 * 60); // 30 minutes
}

startQuiz();

