/**
 * Interactive Chemistry Sample Test Engine (inspired by resillience.in/test/Chemistry)
 */
(function () {
  "use strict";

  const DATA = window.JEEGOAT_DATA;
  if (!DATA || !Array.isArray(DATA.sampleTests)) return;

  const listSection = document.getElementById("testListSection");
  const grid = document.getElementById("sampleTestsGrid");
  const quizSection = document.getElementById("quizSection");
  const resultSection = document.getElementById("quizResultSection");
  const quizTitle = document.getElementById("quizTitle");
  const quizTimer = document.getElementById("quizTimer");
  const quizCard = document.getElementById("quizCard");
  const quizProgress = document.getElementById("quizProgress");
  const prevBtn = document.getElementById("quizPrevBtn");
  const nextBtn = document.getElementById("quizNextBtn");
  const submitBtn = document.getElementById("quizSubmitBtn");
  const backBtn = document.getElementById("quizBackBtn");
  const resultBox = document.getElementById("quizResultBox");

  if (!grid) return;

  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let activeTest = null;
  let currentIdx = 0;
  let answers = [];
  let timerId = null;
  let secondsLeft = 0;

  // Render the 3 Chemistry sample paper cards
  grid.innerHTML = DATA.sampleTests
    .map(
      (t, i) => `
    <article class="program-card test-card${i === 1 ? " featured" : ""}">
      <div class="program-icon ${i === 0 ? "blue" : i === 1 ? "gold" : "navy"}">🧪</div>
      <h3>${esc(t.title)}</h3>
      <p class="test-topic">${esc(t.topic)}</p>
      <div class="test-meta">
        <span><strong>Questions:</strong> ${t.questions.length}</span>
        <span><strong>Duration:</strong> ${t.durationMins} mins</span>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-start-test="${esc(t.id)}">
        Start Test →
      </button>
    </article>`
    )
    .join("");

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const stopTimer = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const showList = () => {
    stopTimer();
    activeTest = null;
    listSection.hidden = false;
    quizSection.hidden = true;
    resultSection.hidden = true;
  };

  const renderQuestion = () => {
    const total = activeTest.questions.length;
    const item = activeTest.questions[currentIdx];
    const picked = answers[currentIdx];

    quizProgress.textContent = `Question ${currentIdx + 1} of ${total}`;
    prevBtn.disabled = currentIdx === 0;
    nextBtn.hidden = currentIdx === total - 1;
    submitBtn.hidden = currentIdx !== total - 1;

    quizCard.innerHTML = `
      <div class="quiz-q-text">Q${currentIdx + 1}. ${esc(item.q)}</div>
      <div class="quiz-options">
        ${item.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-option${picked === idx ? " selected" : ""}" data-opt="${idx}">
            <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span>${esc(opt)}</span>
          </button>`
          )
          .join("")}
      </div>`;

    quizCard.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        answers[currentIdx] = Number(btn.dataset.opt);
        renderQuestion();
      });
    });
  };

  const submitTest = () => {
    stopTimer();
    const total = activeTest.questions.length;
    let correct = 0;

    const breakdownHtml = activeTest.questions
      .map((item, i) => {
        const userAns = answers[i];
        const isCorrect = userAns === item.answer;
        if (isCorrect) correct += 1;
        return `
        <div class="review-item ${isCorrect ? "ok" : "wrong"}">
          <strong>Q${i + 1}. ${esc(item.q)}</strong>
          <div class="review-ans">
            <span>Your answer: ${userAns === null ? "Not attempted" : esc(item.options[userAns])}</span>
            <span>Correct: ${esc(item.options[item.answer])}</span>
          </div>
          <p class="review-exp">${esc(item.exp)}</p>
        </div>`;
      })
      .join("");

    quizSection.hidden = true;
    resultSection.hidden = false;
    resultBox.innerHTML = `
      <div class="result-score-head">
        <h2>${esc(activeTest.title)} — Result</h2>
        <div class="result-score">${correct} / ${total}</div>
        <div class="result-actions">
          <button type="button" class="btn btn-outline btn-sm" id="retakeBtn">Try Another Paper</button>
          <button type="button" class="btn btn-primary btn-sm" data-open-demo>Discuss With Ravi Sir</button>
        </div>
      </div>
      <div class="review-list">${breakdownHtml}</div>`;

    document.getElementById("retakeBtn")?.addEventListener("click", showList);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const startTest = (testId) => {
    activeTest = DATA.sampleTests.find((t) => t.id === testId);
    if (!activeTest) return;
    currentIdx = 0;
    answers = new Array(activeTest.questions.length).fill(null);
    secondsLeft = activeTest.durationMins * 60;

    quizTitle.textContent = activeTest.title;
    quizTimer.textContent = formatTime(secondsLeft);
    listSection.hidden = true;
    resultSection.hidden = true;
    quizSection.hidden = false;
    renderQuestion();

    stopTimer();
    timerId = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        submitTest();
        return;
      }
      quizTimer.textContent = formatTime(secondsLeft);
    }, 1000);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-start-test]");
    if (btn) startTest(btn.dataset.startTest);
  });

  backBtn?.addEventListener("click", showList);
  prevBtn?.addEventListener("click", () => {
    if (currentIdx > 0) {
      currentIdx -= 1;
      renderQuestion();
    }
  });
  nextBtn?.addEventListener("click", () => {
    if (activeTest && currentIdx < activeTest.questions.length - 1) {
      currentIdx += 1;
      renderQuestion();
    }
  });
  submitBtn?.addEventListener("click", submitTest);
})();
