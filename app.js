const questions = [
  {
    category: "วางแผนการเงิน",
    question: "ได้เงินค่าขนมมา 500 บาท วิธีไหนช่วยให้รู้ว่าเราใช้เงินไปกับอะไรบ้าง?",
    answers: ["ใช้ไปก่อน ถ้าเหลือค่อยจำ", "จดรายรับและรายจ่ายทุกครั้ง", "ถามเพื่อนว่าเหลือเท่าไหร่"],
    correct: 1,
    explanation: "การจดบันทึกช่วยให้เห็นว่าเงินเข้าและออกทางไหน แล้ววางแผนครั้งต่อไปได้ดีขึ้น"
  },
  {
    category: "เป้าหมายการออม",
    question: "อยากซื้อหูฟังราคา 1,200 บาท ควรเริ่มต้นอย่างไร?",
    answers: ["ยืมเงินเพื่อนมาซื้อก่อน", "ออมเงินตามจำนวนที่ไหวและกำหนดเวลา", "ใช้เงินค่าขนมทั้งหมดทันที"],
    correct: 1,
    explanation: "ตั้งเป้าหมายและแบ่งออมอย่างสม่ำเสมอ ช่วยให้ซื้อของที่อยากได้โดยไม่กระทบค่าใช้จ่ายจำเป็น"
  },
  {
    category: "รู้จักความจำเป็น",
    question: "ข้อไหนเป็นตัวอย่างของ “ความจำเป็น” มากกว่า “ความอยากได้”?",
    answers: ["ซื้อเกมใหม่เพราะกำลังลดราคา", "ซื้ออาหารกลางวันในวันที่หิว", "ซื้อรองเท้าคู่ใหม่ตามเพื่อน"],
    correct: 1,
    explanation: "อาหารเป็นสิ่งจำเป็นในชีวิตประจำวัน ส่วนเกมหรือรองเท้าคู่ใหม่อาจรอได้ ลองถามตัวเองก่อนซื้อทุกครั้ง"
  },
  {
    category: "รู้ทันกลโกง",
    question: "มีคนส่งลิงก์มาบอกว่า “รับเงินฟรี” และขอรหัส OTP ควรทำอย่างไร?",
    answers: ["ส่งรหัสให้ ถ้าเขาบอกว่าเป็นเจ้าหน้าที่", "กดลิงก์แล้วกรอกข้อมูลให้ครบ", "ไม่ส่งรหัส ไม่กดลิงก์ และบอกผู้ใหญ่ที่ไว้ใจ"],
    correct: 2,
    explanation: "รหัส OTP เป็นข้อมูลลับ ห้ามบอกใคร แม้อ้างว่าเป็นเจ้าหน้าที่ หากไม่แน่ใจให้ปรึกษาผู้ใหญ่ที่ไว้ใจ"
  },
  {
    category: "เงินออม",
    question: "ถ้าได้เงิน 100 บาทและตั้งใจออม 10% ควรเก็บไว้เท่าไหร่?",
    answers: ["10 บาท", "20 บาท", "50 บาท"],
    correct: 0,
    explanation: "10% ของ 100 บาท คือ 10 บาท การเริ่มออมทีละนิดเป็นนิสัยที่ดีและทำต่อได้ในระยะยาว"
  }
];

const startScreen = document.querySelector("#quiz-start");
const playScreen = document.querySelector("#quiz-play");
const resultScreen = document.querySelector("#quiz-result");
const answerList = document.querySelector("#answer-list");
const feedback = document.querySelector("#answer-feedback");
const nextButton = document.querySelector("#next-question");
const progressFill = document.querySelector("#progress-fill");
const journeySteps = document.querySelectorAll("[data-journey-step]");
const completedJourneySteps = new Set();
let currentQuestion = 0;
let score = 0;
let answered = false;

function updateJourney() {
  const completed = completedJourneySteps.size;
  document.querySelector("#journey-count").textContent = `${completed}/3 สเต็ป`;
  document.querySelector("#journey-fill").style.width = `${(completed / 3) * 100}%`;
  document.querySelector(".journey-track").setAttribute("aria-valuenow", String(completed));
  const message = completed === 3
    ? "เยี่ยมเลย! คุณทำครบทุกสเต็ปแล้ว 🎉"
    : completed > 0
      ? `ดีมาก! เหลืออีก ${3 - completed} สเต็ป`
      : "พร้อมเริ่มแล้วหรือยัง?";
  document.querySelector("#journey-message").textContent = message;

  journeySteps.forEach((link) => {
    const isComplete = completedJourneySteps.has(Number(link.dataset.journeyStep));
    link.closest(".journey-card").classList.toggle("is-complete", isComplete);
    link.setAttribute("aria-label", `${link.textContent.trim()}${isComplete ? " — ทำแล้ว" : ""}`);
  });
}

journeySteps.forEach((link) => {
  link.addEventListener("click", () => {
    completedJourneySteps.add(Number(link.dataset.journeyStep));
    updateJourney();
  });
});

const lessonCards = document.querySelectorAll("[data-lesson]");
const readLessons = new Set();

function updateLessonProgress() {
  const total = lessonCards.length;
  const read = readLessons.size;
  document.querySelector("#lesson-count").textContent = `${read}/${total} บทเรียน`;
  document.querySelector("#lesson-fill").style.width = `${(read / total) * 100}%`;
  document.querySelector(".lesson-track").setAttribute("aria-valuenow", String(read));
  document.querySelector("#lesson-message").textContent = read === total
    ? "อ่านครบแล้ว! ลองทำแบบทดสอบดู 🎉"
    : read > 0
      ? `เปิดอ่านแล้ว ${read} เรื่อง เลือกอ่านต่อได้เลย`
      : "เลือกอ่านหัวข้อที่สนใจได้เลย";

  lessonCards.forEach((card) => {
    card.classList.toggle("is-read", readLessons.has(Number(card.dataset.lesson)));
  });
}

lessonCards.forEach((card) => {
  card.querySelector("details").addEventListener("toggle", (event) => {
    if (event.currentTarget.open) {
      readLessons.add(Number(card.dataset.lesson));
      updateLessonProgress();
    }
  });
});

const challengeTasks = [...document.querySelectorAll("[data-challenge-task]")];
const challengeStorageKey = "smart-save-7-day-challenge-v1";
const challengeStorageNote = document.querySelector("#challenge-storage-note");
let canSaveChallenge = true;

function handleChallengeStorageError(error) {
  if (error instanceof DOMException && ["SecurityError", "QuotaExceededError"].includes(error.name)) {
    canSaveChallenge = false;
    challengeStorageNote.textContent = "เบราว์เซอร์นี้ปิดการบันทึกไว้ ความคืบหน้าจะแสดงระหว่างเปิดหน้านี้เท่านั้น";
    return;
  }
  throw error;
}

if (challengeTasks.length > 0) {
  let savedChallenge = null;
  try {
    savedChallenge = localStorage.getItem(challengeStorageKey);
  } catch (error) {
    handleChallengeStorageError(error);
  }

  if (savedChallenge) {
    try {
      const parsedChallenge = JSON.parse(savedChallenge);
      if (Array.isArray(parsedChallenge)
        && parsedChallenge.length === challengeTasks.length
        && parsedChallenge.every((value) => typeof value === "boolean")) {
        challengeTasks.forEach((task, index) => { task.checked = parsedChallenge[index]; });
      } else {
        challengeStorageNote.textContent = "ข้อมูลความคืบหน้าเดิมไม่ตรงกับภารกิจชุดนี้ เริ่มทำภารกิจใหม่ได้เลย";
      }
    } catch (error) {
      if (error instanceof SyntaxError) {
        challengeStorageNote.textContent = "อ่านข้อมูลความคืบหน้าเดิมไม่ได้ เริ่มทำภารกิจใหม่ได้เลย";
      } else {
        throw error;
      }
    }
  }

  function updateChallenge() {
    const completed = challengeTasks.filter((task) => task.checked).length;
    const challengeTrack = document.querySelector(".challenge-track");
    document.querySelector("#challenge-count").textContent = `${completed}/${challengeTasks.length} ภารกิจ`;
    document.querySelector("#challenge-fill").style.width = `${(completed / challengeTasks.length) * 100}%`;
    challengeTrack.setAttribute("aria-valuenow", String(completed));
    document.querySelector("#challenge-message").textContent = completed === challengeTasks.length
      ? "ครบทั้ง 7 ภารกิจแล้ว เยี่ยมมาก! 🎉"
      : completed > 0
        ? `ทำได้แล้ว ${completed} ภารกิจ ค่อย ๆ ทำต่อได้เลย`
        : "เลือกภารกิจที่ทำสำเร็จแล้ว";

    challengeTasks.forEach((task) => {
      task.closest(".challenge-task").classList.toggle("is-complete", task.checked);
    });
  }

  function saveChallenge() {
    updateChallenge();
    if (!canSaveChallenge) return;
    try {
      localStorage.setItem(challengeStorageKey, JSON.stringify(challengeTasks.map((task) => task.checked)));
    } catch (error) {
      handleChallengeStorageError(error);
    }
  }

  challengeTasks.forEach((task) => task.addEventListener("change", saveChallenge));
  document.querySelector("#reset-challenge").addEventListener("click", () => {
    challengeTasks.forEach((task) => { task.checked = false; });
    updateChallenge();
    if (!canSaveChallenge) return;
    try {
      localStorage.removeItem(challengeStorageKey);
    } catch (error) {
      handleChallengeStorageError(error);
    }
  });

  updateChallenge();
}

const miniTips = [
  { icon: "📝", text: "จดรายจ่ายวันนี้สัก 1 วัน แค่เห็นว่าเงินไปไหน ก็เริ่มวางแผนได้แล้ว" },
  { icon: "⏳", text: "ก่อนซื้อของที่ไม่จำเป็น ลองรอ 24 ชั่วโมง แล้วค่อยตัดสินใจอีกครั้ง" },
  { icon: "🔐", text: "รหัส OTP เป็นความลับ อย่าแชร์ให้ใคร แม้คนส่งข้อความจะบอกว่าเป็นเจ้าหน้าที่" },
  { icon: "🎯", text: "ตั้งเป้าหมายออมเล็ก ๆ ที่ทำได้จริง แล้วค่อยเพิ่มเมื่อพร้อม" },
  { icon: "🛒", text: "ก่อนซื้อ ลองเทียบราคาต่อหน่วยและถามตัวเองว่าจะได้ใช้จริงไหม" }
];
let currentTip = 0;
document.querySelector("#new-tip").addEventListener("click", () => {
  const nextTip = Math.floor(Math.random() * (miniTips.length - 1));
  currentTip = nextTip >= currentTip ? nextTip + 1 : nextTip;
  document.querySelector("#tip-icon").textContent = miniTips[currentTip].icon;
  document.querySelector("#tip-text").textContent = miniTips[currentTip].text;
  document.querySelector("#tip-number").textContent = `${String(currentTip + 1).padStart(2, "0")} / ${String(miniTips.length).padStart(2, "0")}`;
});

const plannerGoal = document.querySelector("#savings-goal");
const plannerCurrent = document.querySelector("#current-savings");
const plannerWeekly = document.querySelector("#weekly-savings");
const weeksResult = document.querySelector("#weeks-result");
const plannerEncouragement = document.querySelector("#planner-encouragement");

function updateSavingsPlan() {
  const rawValues = [plannerGoal.value, plannerCurrent.value, plannerWeekly.value].map((value) => value.trim());
  const values = rawValues.map(Number);
  const [goal, current, weekly] = values;
  const hasValues = rawValues.every((value) => value !== "");
  const isValid = hasValues && values.every(Number.isFinite)
    && goal >= 1 && goal <= 10000000 && current >= 0 && current <= 10000000
    && weekly >= 1 && weekly <= 1000000;

  if (!isValid) {
    weeksResult.textContent = "กรอกจำนวนเงินให้ถูกต้อง";
    plannerEncouragement.textContent = "ใส่จำนวนเงินตั้งแต่ 1 บาทขึ้นไปเพื่อคำนวณแผน";
    return;
  }

  if (current >= goal) {
    weeksResult.textContent = "ถึงเป้าหมายแล้ว! 🎉";
    plannerEncouragement.textContent = "ยอดเงินออมปัจจุบันถึงหรือเกินเป้าหมายที่ตั้งไว้แล้ว";
    return;
  }

  const remaining = goal - current;
  const weeks = Math.ceil(remaining / weekly);
  weeksResult.textContent = `${weeks.toLocaleString("th-TH")} สัปดาห์`;
  plannerEncouragement.textContent = weeks === 1
    ? "อีกแค่สัปดาห์เดียวก็ถึงเป้าหมายแล้ว! 🎉"
    : `เหลืออีก ${remaining.toLocaleString("th-TH")} บาท เริ่มทีละนิดก็เข้าใกล้เป้าหมายได้ ✨`;
}

plannerGoal.addEventListener("input", updateSavingsPlan);
plannerCurrent.addEventListener("input", updateSavingsPlan);
plannerWeekly.addEventListener("input", updateSavingsPlan);

function showQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  document.querySelector("#question-count").textContent = `ข้อ ${currentQuestion + 1} จาก ${questions.length}`;
  document.querySelector("#question-category").textContent = item.category;
  document.querySelector("#question-text").textContent = item.question;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  feedback.classList.add("is-hidden");
  feedback.classList.remove("is-wrong");
  nextButton.classList.add("is-hidden");
  answerList.replaceChildren();

  item.answers.forEach((answer, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "answer-option";
    option.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    option.lastElementChild.textContent = answer;
    option.addEventListener("click", () => chooseAnswer(index));
    answerList.append(option);
  });
}

function chooseAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const item = questions[currentQuestion];
  const options = answerList.querySelectorAll(".answer-option");
  options.forEach((option, index) => {
    option.disabled = true;
    if (index === item.correct) option.classList.add("is-correct");
    if (index === selectedIndex && index !== item.correct) option.classList.add("is-incorrect");
  });
  const isCorrect = selectedIndex === item.correct;
  if (isCorrect) score += 1;
  feedback.textContent = `${isCorrect ? "ถูกต้อง! " : "ยังไม่ใช่นะ "}${item.explanation}`;
  feedback.classList.toggle("is-wrong", !isCorrect);
  feedback.classList.remove("is-hidden");
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'ดูผลคะแนน <span aria-hidden="true">→</span>'
    : 'ข้อต่อไป <span aria-hidden="true">→</span>';
  nextButton.classList.remove("is-hidden");
  nextButton.focus();
}

function showResult() {
  playScreen.classList.add("is-hidden");
  resultScreen.classList.remove("is-hidden");
  document.querySelector("#score-value").textContent = `${score}/${questions.length}`;
  let title;
  let message;
  let emoji;
  if (score === questions.length) {
    title = "สุดยอดเลย!";
    message = "คุณมีพื้นฐานการเงินที่แน่นมาก เอาความรู้ไปใช้และแบ่งปันต่อได้เลย";
    emoji = "🏆";
  } else if (score >= 3) {
    title = "ทำได้ดีมาก!";
    message = "คุณเข้าใจเรื่องเงินได้ดีแล้ว ลองทบทวนข้อที่พลาดเพื่อเก่งขึ้นอีก";
    emoji = "🌟";
  } else {
    title = "เริ่มต้นได้ดี!";
    message = "ทุกคนเรียนรู้ได้ ลองอ่านคำอธิบายแล้วเล่นอีกครั้งเพื่อเก็บความรู้เพิ่ม";
    emoji = "🌱";
  }
  document.querySelector("#result-title").textContent = title;
  document.querySelector("#result-message").textContent = message;
  document.querySelector("#result-emoji").textContent = emoji;
  document.querySelector("#restart-quiz").focus();
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  startScreen.classList.add("is-hidden");
  resultScreen.classList.add("is-hidden");
  playScreen.classList.remove("is-hidden");
  showQuestion();
}

document.querySelector("#start-quiz").addEventListener("click", startQuiz);
document.querySelector("#restart-quiz").addEventListener("click", startQuiz);
nextButton.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    showQuestion();
    document.querySelector("#question-text").focus({ preventScroll: true });
  } else {
    showResult();
  }
});
