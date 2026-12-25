const riskProfiles = {
  steady: { label: "ผันผวนต่ำ", minimum: -0.04, maximum: 0.08, color: "steady" },
  balanced: { label: "ผันผวนปานกลาง", minimum: -0.16, maximum: 0.22, color: "balanced" },
  growth: { label: "ผันผวนสูง", minimum: -0.34, maximum: 0.42, color: "growth" }
};

const lifeStages = [
  {
    age: 0,
    title: "วันแรกของชีวิต: วางรากฐานเงินออม",
    story: "ครอบครัวเริ่มแบ่งเงินไว้ให้อนาคต คุณจะเลือกแผนตั้งต้นแบบไหน?",
    choices: [
      { title: "เก็บในบัญชีที่ถอนง่าย", description: "เริ่มออมเดือนละ 300 บาท เน้นเก็บเงินไว้ใกล้ตัว", monthlySaving: 300, investShare: 0, risk: "steady" },
      { title: "แบ่งออมและลงทุนระยะยาว", description: "ออมเดือนละ 500 บาท แบ่ง 35% ไปลงทุนจำลอง", monthlySaving: 500, investShare: 0.35, risk: "balanced" },
      { title: "ตั้งกองทุนอนาคตให้โต", description: "ออมเดือนละ 700 บาท ลงทุนจำลอง 55% และรับความผันผวนได้", monthlySaving: 700, investShare: 0.55, risk: "growth" }
    ]
  },
  {
    age: 6,
    title: "วัยประถม: เริ่มรู้จักเงินค่าขนม",
    story: "เมื่อเริ่มได้เงินค่าขนม การแบ่งเงินก่อนใช้ช่วยให้เห็นว่าการออมทำได้สม่ำเสมอแค่ไหน",
    choices: [
      { title: "เก็บเศษเงินทุกเดือน", description: "ออมเดือนละ 150 บาท เก็บส่วนใหญ่ไว้ในบัญชี", monthlySaving: 150, investShare: 0.05, risk: "steady" },
      { title: "แบ่งเป็นใช้ ออม และลงทุน", description: "ออมเดือนละ 300 บาท ลงทุนจำลอง 20%", monthlySaving: 300, investShare: 0.2, risk: "balanced" },
      { title: "ตั้งเป้าหมายแล้วทำต่อเนื่อง", description: "ออมเดือนละ 500 บาท ลงทุนจำลอง 35%", monthlySaving: 500, investShare: 0.35, risk: "balanced" }
    ]
  },
  {
    age: 13,
    title: "วัยมัธยม: ตัดสินใจระหว่างของอยากได้กับเป้าหมาย",
    story: "อุปกรณ์ใหม่และกิจกรรมกับเพื่อนมีค่าใช้จ่าย ลองเลือกวิธีออมที่ยังทำไหวในชีวิตจริง",
    choices: [
      { title: "ซื้อของที่อยากได้ก่อน", description: "เหลือออมเดือนละ 250 บาท ลงทุนจำลอง 10%", monthlySaving: 250, investShare: 0.1, risk: "steady" },
      { title: "ตั้งงบรายสัปดาห์", description: "เหลือออมเดือนละ 600 บาท ลงทุนจำลอง 25%", monthlySaving: 600, investShare: 0.25, risk: "balanced" },
      { title: "ออมเพื่อเป้าหมายระยะยาว", description: "ออมเดือนละ 900 บาท ลงทุนจำลอง 40%", monthlySaving: 900, investShare: 0.4, risk: "growth" }
    ]
  },
  {
    age: 18,
    title: "อายุ 18: เลือกเส้นทางเรียนหรือเริ่มทำงาน",
    story: "ทั้งการเรียนต่อและเริ่มทำงานมีค่าใช้จ่ายต่างกัน เลือกแผนที่สอดคล้องกับสถานการณ์ของคุณ",
    choices: [
      { title: "เรียนต่อพร้อมหาทุน", description: "หลังค่าใช้จ่าย เหลือออมเดือนละ 1,200 บาท ลงทุนจำลอง 15%", monthlySaving: 1200, investShare: 0.15, risk: "steady" },
      { title: "เรียนและทำงานพิเศษ", description: "แบ่งเวลาทำงาน เหลือออมเดือนละ 2,200 บาท ลงทุนจำลอง 30%", monthlySaving: 2200, investShare: 0.3, risk: "balanced" },
      { title: "เริ่มทำงานและพัฒนาทักษะ", description: "ออมเดือนละ 3,200 บาท ลงทุนจำลอง 45%", monthlySaving: 3200, investShare: 0.45, risk: "growth" }
    ]
  },
  {
    age: 22,
    title: "อายุ 22: งานแรกและรายรับประจำ",
    story: "เงินเดือนก้อนแรกมาพร้อมค่าเดินทาง ที่พัก และค่าใช้จ่ายจำเป็น การออมก่อนใช้ช่วยสร้างวินัย",
    choices: [
      { title: "เริ่มจากเงินสำรอง", description: "ออมเดือนละ 4,000 บาท ลงทุนจำลอง 15% เน้นสภาพคล่อง", monthlySaving: 4000, investShare: 0.15, risk: "steady" },
      { title: "ออมสม่ำเสมอทุกเดือน", description: "ออมเดือนละ 7,000 บาท ลงทุนจำลอง 35%", monthlySaving: 7000, investShare: 0.35, risk: "balanced" },
      { title: "เร่งเป้าหมายระยะยาว", description: "ออมเดือนละ 10,000 บาท ลงทุนจำลอง 55%", monthlySaving: 10000, investShare: 0.55, risk: "growth" }
    ]
  },
  {
    age: 30,
    title: "อายุ 30: บ้าน ครอบครัว และเป้าหมายใหญ่",
    story: "ภาระค่าใช้จ่ายอาจเพิ่มขึ้น เลือกจัดสมดุลระหว่างเป้าหมายวันนี้กับเงินสำหรับอนาคต",
    choices: [
      { title: "เน้นเงินสำรองและสภาพคล่อง", description: "ออมเดือนละ 6,000 บาท ลงทุนจำลอง 15%", monthlySaving: 6000, investShare: 0.15, risk: "steady" },
      { title: "แยกบัญชีตามเป้าหมาย", description: "ออมเดือนละ 11,000 บาท ลงทุนจำลอง 35%", monthlySaving: 11000, investShare: 0.35, risk: "balanced" },
      { title: "ลงทุนเพื่อเป้าหมายระยะยาว", description: "ออมเดือนละ 16,000 บาท ลงทุนจำลอง 55%", monthlySaving: 16000, investShare: 0.55, risk: "growth" }
    ]
  },
  {
    age: 40,
    title: "อายุ 40: รับมือเหตุไม่คาดคิด",
    story: "ค่ารักษา การเปลี่ยนงาน หรือเหตุฉุกเฉินเกิดขึ้นได้ การมีเงินสำรองช่วยลดโอกาสต้องถอนเงินลงทุนผิดเวลา",
    choices: [
      { title: "เติมเงินสำรองฉุกเฉิน", description: "ออมเดือนละ 7,000 บาท ลงทุนจำลอง 10% และเน้นเงินพร้อมใช้", monthlySaving: 7000, investShare: 0.1, risk: "steady" },
      { title: "รักษาสมดุลระหว่างออมกับลงทุน", description: "ออมเดือนละ 13,000 บาท ลงทุนจำลอง 30%", monthlySaving: 13000, investShare: 0.3, risk: "balanced" },
      { title: "เพิ่มเงินลงทุนระยะยาว", description: "ออมเดือนละ 18,000 บาท ลงทุนจำลอง 45%", monthlySaving: 18000, investShare: 0.45, risk: "growth" }
    ]
  },
  {
    age: 50,
    title: "อายุ 50: เตรียมพร้อมสู่วัยเกษียณ",
    story: "เหลือเวลาอีก 10 ปีก่อนจบเกม ลองพิจารณาความเสี่ยงและเวลาที่เหลือให้เหมาะกับเป้าหมาย",
    choices: [
      { title: "ค่อย ๆ ลดความผันผวน", description: "ออมเดือนละ 8,000 บาท ลงทุนจำลอง 10% ในแบบผันผวนต่ำ", monthlySaving: 8000, investShare: 0.1, risk: "steady" },
      { title: "กระจายเงินหลายแบบ", description: "ออมเดือนละ 13,000 บาท ลงทุนจำลอง 25%", monthlySaving: 13000, investShare: 0.25, risk: "balanced" },
      { title: "คงแผนเติบโตต่อ", description: "ออมเดือนละ 18,000 บาท ลงทุนจำลอง 40% และรับความผันผวนได้", monthlySaving: 18000, investShare: 0.4, risk: "growth" }
    ]
  }
];

const lifeStageContainer = document.querySelector("#life-game-stage");
const feedbackContainer = document.querySelector("#life-game-feedback");
const ageDisplay = document.querySelector("#life-age");
const totalDisplay = document.querySelector("#life-total");
const depositsDisplay = document.querySelector("#life-deposits");
const progressText = document.querySelector("#life-progress-text");
const progressFill = document.querySelector("#life-progress-fill");
const progressTrack = document.querySelector(".life-game-track");

const formatBaht = (amount) => `${new Intl.NumberFormat("th-TH", { maximumFractionDigits: 0 }).format(Math.round(amount))} บาท`;
const formatPercent = (rate) => new Intl.NumberFormat("th-TH", { style: "percent", maximumFractionDigits: 1, signDisplay: "always" }).format(rate);
const getTotalBalance = () => Math.round(cashBalance) + Math.round(investmentBalance);

let cashBalance;
let investmentBalance;
let lifetimeDeposits;
let currentAge;
let stageIndex;
let gameHistory;

function resetGame() {
  cashBalance = 0;
  investmentBalance = 0;
  lifetimeDeposits = 0;
  currentAge = 0;
  stageIndex = 0;
  gameHistory = [];
  feedbackContainer.hidden = true;
  feedbackContainer.replaceChildren();
  updateDashboard();
  renderStage();
}

function updateDashboard() {
  ageDisplay.textContent = `${currentAge} ปี`;
  totalDisplay.textContent = formatBaht(getTotalBalance());
  depositsDisplay.textContent = formatBaht(lifetimeDeposits);
}

function updateProgress(completedStages) {
  progressText.textContent = completedStages === lifeStages.length
    ? "ครบ 8 ช่วงวัยแล้ว"
    : `ด่าน ${completedStages + 1} จาก ${lifeStages.length}`;
  progressFill.style.width = `${(completedStages / lifeStages.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(completedStages));
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function renderStage() {
  updateProgress(stageIndex);
  const stage = lifeStages[stageIndex];
  const nextAge = lifeStages[stageIndex + 1]?.age ?? 60;
  const heading = createTextElement("span", "life-stage-age", `ช่วงวัย ${stage.age} ปี`);
  const title = createTextElement("h2", "", stage.title);
  const story = createTextElement("p", "life-stage-story", stage.story);
  const optionsHeading = createTextElement("h3", "life-choices-heading", "เลือกแผนสำหรับช่วงวัยนี้");
  const choices = document.createElement("div");
  choices.className = "life-choice-grid";

  stage.choices.forEach((choice, choiceIndex) => {
    const profile = riskProfiles[choice.risk];
    const button = document.createElement("button");
    button.className = "life-choice";
    button.type = "button";
    button.dataset.choiceIndex = String(choiceIndex);
    button.append(
      createTextElement("span", "life-choice-number", `ทางเลือก ${choiceIndex + 1}`),
      createTextElement("strong", "life-choice-title", choice.title),
      createTextElement("span", "life-choice-description", choice.description)
    );

    const details = document.createElement("span");
    details.className = "life-choice-details";
    details.append(
      createTextElement("span", "", `ออมเดือนละ ${formatBaht(choice.monthlySaving)}`),
      createTextElement("span", `life-risk-tag life-risk-${profile.color}`, `ลงทุน ${Math.round(choice.investShare * 100)}% · ${profile.label}`)
    );
    button.append(details);
    button.addEventListener("click", () => choosePlan(choice, button, nextAge));
    choices.append(button);
  });

  const stageContent = document.createElement("div");
  stageContent.className = "life-stage-heading";
  stageContent.append(heading, title, story, optionsHeading);
  lifeStageContainer.replaceChildren(stageContent, choices);
  feedbackContainer.hidden = true;
  feedbackContainer.replaceChildren();
}

function simulatePeriod(choice, fromAge, toAge) {
  const profile = riskProfiles[choice.risk];
  const months = (toAge - fromAge) * 12;
  const cashDeposit = choice.monthlySaving * (1 - choice.investShare);
  const investmentDeposit = choice.monthlySaving * choice.investShare;
  const startCash = cashBalance;
  const startInvestment = investmentBalance;
  const annualReturns = [];

  for (let year = fromAge; year < toAge; year += 1) {
    const hasInvestment = investmentDeposit > 0 || investmentBalance > 0;
    const annualReturn = hasInvestment
      ? profile.minimum + Math.random() * (profile.maximum - profile.minimum)
      : 0;
    const monthlyInvestmentRate = Math.pow(1 + annualReturn, 1 / 12) - 1;
    annualReturns.push(annualReturn);

    for (let month = 0; month < 12; month += 1) {
      cashBalance = (cashBalance + cashDeposit) * (1 + 0.01 / 12);
      investmentBalance = (investmentBalance + investmentDeposit) * (1 + monthlyInvestmentRate);
    }
  }

  const deposits = choice.monthlySaving * months;
  lifetimeDeposits += deposits;
  const record = {
    fromAge,
    toAge,
    choiceTitle: choice.title,
    monthlySaving: choice.monthlySaving,
    investShare: choice.investShare,
    riskLabel: profile.label,
    riskMinimum: profile.minimum,
    riskMaximum: profile.maximum,
    deposits,
    annualReturns,
    cashBalance,
    investmentBalance,
    total: getTotalBalance(),
    investmentChange: investmentBalance - startInvestment - investmentDeposit * months,
    cashInterest: cashBalance - startCash - cashDeposit * months
  };
  gameHistory.push(record);
  currentAge = toAge;
  updateDashboard();
  return record;
}

function createPeriodSummary(record) {
  const summary = document.createElement("div");
  summary.className = "life-period-summary";
  summary.append(
    createTextElement("span", "life-result-eyebrow", `ผลจำลองช่วงอายุ ${record.fromAge}–${record.toAge} ปี`),
    createTextElement("h3", "", `เลือก: ${record.choiceTitle}`),
    createTextElement("p", "life-result-lead", `ตลอด ${record.toAge - record.fromAge} ปี ออมเพิ่ม ${formatBaht(record.deposits)} โดยเฉลี่ย ${formatBaht(record.monthlySaving)} ต่อเดือน`)
  );

  const balances = document.createElement("div");
  balances.className = "life-period-balances";
  [
    ["เงินออม", record.cashBalance],
    ["เงินลงทุน", record.investmentBalance],
    ["รวมปลายช่วงวัย", record.total]
  ].forEach(([label, amount]) => {
    const item = document.createElement("div");
    item.append(createTextElement("span", "", label), createTextElement("strong", "", formatBaht(amount)));
    balances.append(item);
  });
  summary.append(balances);

  const positiveYears = record.annualReturns.filter((rate) => rate > 0).length;
  const negativeYears = record.annualReturns.length - positiveYears;
  const investmentMessage = record.investShare === 0
    ? "ช่วงนี้เลือกไม่ลงทุน จึงไม่มีความผันผวนจากตลาด"
    : `${record.investmentChange >= 0 ? "ผลตอบแทนลงทุนจำลอง" : "ขาดทุนลงทุนจำลอง"}: ${formatBaht(Math.abs(record.investmentChange))} · ปีบวก ${positiveYears} ปี / ปีลบ ${negativeYears} ปี · กรอบต่อปี ${formatPercent(record.riskMinimum)} ถึง ${formatPercent(record.riskMaximum)}`;
  summary.append(createTextElement("p", "life-market-note", investmentMessage));
  return summary;
}

function choosePlan(choice, selectedButton, nextAge) {
  const buttons = lifeStageContainer.querySelectorAll(".life-choice");
  buttons.forEach((button) => { button.disabled = true; });
  selectedButton.classList.add("is-selected");
  const fromAge = currentAge;
  const record = simulatePeriod(choice, fromAge, nextAge);
  const summary = createPeriodSummary(record);
  updateProgress(stageIndex + 1);
  feedbackContainer.hidden = false;

  if (stageIndex === lifeStages.length - 1) {
    summary.append(renderFinalResults());
  } else {
    const continueButton = createTextElement("button", "button button-primary life-continue", `ไปต่อที่อายุ ${nextAge} ปี`);
    continueButton.type = "button";
    continueButton.addEventListener("click", () => {
      stageIndex += 1;
      renderStage();
      document.querySelector(".life-game-board").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    summary.append(continueButton);
  }
  feedbackContainer.replaceChildren(summary);
}

function renderFinalResults() {
  const final = document.createElement("section");
  final.className = "life-final-results";
  final.setAttribute("aria-labelledby", "life-final-title");
  final.append(
    createTextElement("span", "life-result-eyebrow", "FINISH · AGE 60"),
    createTextElement("h2", "", "มาถึงวัย 60 แล้ว!"),
    createTextElement("p", "life-result-lead", "นี่คือผลจากการตัดสินใจและสถานการณ์ตลาดจำลองในเส้นทางของคุณ")
  );

  const total = createTextElement("strong", "life-final-total", formatBaht(getTotalBalance()));
  total.id = "life-final-total";
  final.append(createTextElement("span", "life-final-label", "เงินออมและลงทุนรวม"), total);

  const profit = getTotalBalance() - Math.round(lifetimeDeposits);
  const totals = document.createElement("div");
  totals.className = "life-period-balances life-final-balances";
  [
    ["ยอดเงินออม", cashBalance],
    ["มูลค่าเงินลงทุน", investmentBalance],
    ["ออมสะสมตลอดเกม", lifetimeDeposits]
  ].forEach(([label, amount]) => {
    const item = document.createElement("div");
    item.append(createTextElement("span", "", label), createTextElement("strong", "", formatBaht(amount)));
    totals.append(item);
  });
  final.append(totals);
  final.append(createTextElement("p", profit >= 0 ? "life-final-note" : "life-final-note is-loss", `${profit >= 0 ? "ดอกเบี้ยและผลตอบแทนสุทธิ" : "มูลค่าต่ำกว่าเงินที่ออมรวม"} ${formatBaht(Math.abs(profit))} · ผลนี้ผันผวนและเปลี่ยนได้ทุกครั้งที่เล่น`));
  final.append(createLifeChart());
  final.append(createLifeHistory());

  const replayButton = createTextElement("button", "button button-primary life-restart", "เริ่มเส้นทางชีวิตใหม่");
  replayButton.type = "button";
  replayButton.addEventListener("click", resetGame);
  final.append(replayButton);
  return final;
}

function createLifeChart() {
  const figure = document.createElement("figure");
  figure.className = "life-game-chart";
  figure.setAttribute("role", "img");
  figure.setAttribute("aria-label", "กราฟมูลค่าเงินออมและลงทุน ณ ปลายแต่ละช่วงวัย");
  figure.append(createTextElement("figcaption", "", "มูลค่าเงินเมื่อผ่านแต่ละช่วงวัย"));
  const bars = document.createElement("div");
  bars.className = "life-chart-bars";
  const highestTotal = Math.max(...gameHistory.map((item) => item.total), 1);

  gameHistory.forEach((record) => {
    const bar = document.createElement("div");
    bar.className = "life-chart-column";
    const value = document.createElement("span");
    value.className = "life-chart-bar";
    value.style.height = `${Math.max(4, (record.total / highestTotal) * 100)}%`;
    value.setAttribute("aria-hidden", "true");
    bar.append(value, createTextElement("small", "", String(record.toAge)));
    bars.append(bar);
  });
  figure.append(bars);
  return figure;
}

function createLifeHistory() {
  const section = document.createElement("section");
  section.className = "life-game-history";
  section.append(createTextElement("h3", "", "เส้นทางที่คุณเลือก"));
  const list = document.createElement("ol");
  gameHistory.forEach((record) => {
    const item = document.createElement("li");
    item.append(
      createTextElement("strong", "", `อายุ ${record.fromAge} ปี`),
      createTextElement("span", "", `${record.choiceTitle} · ออม ${formatBaht(record.monthlySaving)}/เดือน`)
    );
    list.append(item);
  });
  section.append(list);
  return section;
}

resetGame();
