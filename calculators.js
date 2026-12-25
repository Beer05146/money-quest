const currency = new Intl.NumberFormat("th-TH", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0
});

function readValues(ids) {
  const values = ids.map((id) => document.querySelector(`#${id}`).value.trim());
  if (values.some((value) => value === "")) return null;
  const numbers = values.map(Number);
  return numbers.every(Number.isFinite) ? numbers : null;
}

function formatBaht(value) {
  return `${currency.format(value)} บาท`;
}

function bindInputs(ids, callback) {
  ids.forEach((id) => document.querySelector(`#${id}`).addEventListener("input", callback));
}

function updateSavingsCalculator() {
  const values = readValues(["calc-goal", "calc-current", "calc-weekly"]);
  const result = document.querySelector("#savings-result");
  const weeks = document.querySelector("#savings-weeks");
  const remainingText = document.querySelector("#savings-remaining");

  if (!values) {
    weeks.textContent = "กรอกตัวเลขให้ครบ";
    remainingText.textContent = "ใส่จำนวนเงินตั้งแต่ 0 บาทขึ้นไป";
    result.classList.add("calculator-result-error");
    return;
  }

  const [goal, current, weekly] = values;
  if (goal < 1 || goal > 10000000 || current < 0 || current > 10000000 || weekly <= 0 || weekly > 1000000) {
    weeks.textContent = "ตรวจสอบจำนวนเงิน";
    remainingText.textContent = "เป้าหมายต้องมากกว่า 0 และยอดออมต่อสัปดาห์ต้องมากกว่า 0";
    result.classList.add("calculator-result-error");
    return;
  }
  result.classList.remove("calculator-result-error");

  if (current >= goal) {
    weeks.textContent = "ถึงเป้าหมายแล้ว! 🎉";
    remainingText.textContent = `มีเงินออม ${formatBaht(current)} จากเป้าหมาย ${formatBaht(goal)}`;
    return;
  }

  const remaining = goal - current;
  const weeksNeeded = Math.ceil(remaining / weekly);
  weeks.textContent = `${currency.format(weeksNeeded)} สัปดาห์`;
  remainingText.textContent = `ต้องออมเพิ่ม ${formatBaht(remaining)} · ประมาณ ${currency.format(weeksNeeded / 4.345)} เดือน`;
}

function updateBudgetCalculator() {
  const values = readValues(["budget-total", "budget-needs", "budget-savings", "budget-wants"]);
  const note = document.querySelector("#budget-note");
  const resultIds = ["budget-needs-result", "budget-savings-result", "budget-wants-result"];
  const result = document.querySelector(".budget-results");

  if (!values) {
    resultIds.forEach((id) => { document.querySelector(`#${id}`).textContent = "—"; });
    note.textContent = "กรอกจำนวนเงินและสัดส่วนให้ครบเพื่อคำนวณ";
    note.classList.add("calculator-note-error");
    return;
  }

  const [total, needs, savings, wants] = values;
  const percentages = [needs, savings, wants];
  if (total < 0 || total > 10000000 || percentages.some((value) => value < 0 || value > 100)) {
    resultIds.forEach((id) => { document.querySelector(`#${id}`).textContent = "—"; });
    note.textContent = "จำนวนเงินต้องไม่ติดลบ และแต่ละสัดส่วนต้องอยู่ระหว่าง 0–100%";
    note.classList.add("calculator-note-error");
    return;
  }

  const sum = needs + savings + wants;
  if (percentages.some((value) => !Number.isInteger(value))) {
    resultIds.forEach((id) => { document.querySelector(`#${id}`).textContent = "—"; });
    note.textContent = "สัดส่วนแต่ละหมวดต้องเป็นจำนวนเต็มตั้งแต่ 0–100%";
    note.classList.add("calculator-note-error");
    return;
  }
  if (sum !== 100) {
    resultIds.forEach((id) => { document.querySelector(`#${id}`).textContent = "—"; });
    note.textContent = `สัดส่วนต้องรวมกันเป็น 100% ตอนนี้รวม ${currency.format(sum)}%`;
    note.classList.add("calculator-note-error");
    return;
  }

  const amounts = percentages.map((percent) => total * percent / 100);
  resultIds.forEach((id, index) => {
    document.querySelector(`#${id}`).textContent = formatBaht(amounts[index]);
  });
  note.textContent = "สัดส่วนรวม 100% แล้ว ปรับให้เหมาะกับชีวิตจริงได้";
  note.classList.remove("calculator-note-error");
  result.setAttribute("aria-label", `จำเป็น ${formatBaht(amounts[0])}, ออม ${formatBaht(amounts[1])}, อยากได้ ${formatBaht(amounts[2])}`);
}

function updateDiscountCalculator() {
  const values = readValues(["item-price", "discount-rate"]);
  const saved = document.querySelector("#discount-saved");
  const finalPrice = document.querySelector("#discount-final");
  const result = saved.closest(".calculator-result");

  if (!values) {
    saved.textContent = "กรอกตัวเลขให้ครบ";
    finalPrice.textContent = "ใส่ราคาและเปอร์เซ็นต์ส่วนลด";
    result.classList.add("calculator-result-error");
    return;
  }

  const [price, discount] = values;
  if (price < 0 || price > 10000000 || discount < 0 || discount > 100) {
    saved.textContent = "ตรวจสอบตัวเลข";
    finalPrice.textContent = "ส่วนลดต้องอยู่ระหว่าง 0–100%";
    result.classList.add("calculator-result-error");
    return;
  }

  const amountSaved = price * discount / 100;
  saved.textContent = formatBaht(amountSaved);
  finalPrice.textContent = `จ่ายจริง ${formatBaht(price - amountSaved)}`;
  result.classList.remove("calculator-result-error");
}

function updatePriceChangeCalculator() {
  const values = readValues(["old-price", "new-price"]);
  const percentOutput = document.querySelector("#price-change-percent");
  const amountOutput = document.querySelector("#price-change-amount");
  const result = percentOutput.closest(".calculator-result");

  if (!values) {
    percentOutput.textContent = "กรอกตัวเลขให้ครบ";
    amountOutput.textContent = "ใส่ราคาเดิมและราคาปัจจุบัน";
    result.classList.add("calculator-result-error");
    return;
  }

  const [oldPrice, newPrice] = values;
  if (oldPrice <= 0 || oldPrice > 10000000 || newPrice < 0 || newPrice > 10000000) {
    percentOutput.textContent = "ตรวจสอบตัวเลข";
    amountOutput.textContent = "ราคาเดิมต้องมากกว่า 0 และราคาใหม่ต้องไม่ติดลบ";
    result.classList.add("calculator-result-error");
    return;
  }

  const difference = newPrice - oldPrice;
  const percent = Math.abs(difference / oldPrice * 100);
  if (difference === 0) {
    percentOutput.textContent = "ราคาไม่เปลี่ยน";
    amountOutput.textContent = `เท่าเดิมที่ ${formatBaht(newPrice)}`;
  } else {
    const direction = difference > 0 ? "เพิ่มขึ้น" : "ลดลง";
    percentOutput.textContent = `${direction} ${currency.format(percent)}%`;
    amountOutput.textContent = `${direction} ${formatBaht(Math.abs(difference))}`;
  }
  result.classList.remove("calculator-result-error");
}

function updateInterestCalculator() {
  const values = readValues(["interest-start", "interest-monthly", "interest-rate", "interest-years"]);
  const totalOutput = document.querySelector("#interest-total");
  const breakdown = document.querySelector("#interest-breakdown");
  const result = totalOutput.closest(".calculator-result");

  if (!values) {
    totalOutput.textContent = "กรอกตัวเลขให้ครบ";
    breakdown.textContent = "ใส่ยอดเงิน อัตรา และระยะเวลา";
    result.classList.add("calculator-result-error");
    return;
  }

  const [startingBalance, monthlyDeposit, annualRate, years] = values;
  if (startingBalance < 0 || startingBalance > 10000000
    || monthlyDeposit < 0 || monthlyDeposit > 1000000
    || annualRate < 0 || annualRate > 100
    || years < 1 || years > 80 || !Number.isInteger(years)) {
    totalOutput.textContent = "ตรวจสอบตัวเลข";
    breakdown.textContent = "ตรวจช่วงตัวเลขที่กำหนดไว้ใต้ช่องกรอก";
    result.classList.add("calculator-result-error");
    return;
  }

  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;
  const growthFactor = (1 + monthlyRate) ** months;
  const futureValue = monthlyRate === 0
    ? startingBalance + monthlyDeposit * months
    : startingBalance * growthFactor + monthlyDeposit * ((growthFactor - 1) / monthlyRate);
  const contributions = startingBalance + monthlyDeposit * months;
  const estimatedInterest = futureValue - contributions;

  totalOutput.textContent = formatBaht(futureValue);
  breakdown.textContent = `เงินที่ใส่รวม ${formatBaht(contributions)} · ดอกเบี้ยจำลอง ${formatBaht(estimatedInterest)}`;
  result.classList.remove("calculator-result-error");
}

bindInputs(["calc-goal", "calc-current", "calc-weekly"], updateSavingsCalculator);
bindInputs(["budget-total", "budget-needs", "budget-savings", "budget-wants"], updateBudgetCalculator);
bindInputs(["item-price", "discount-rate"], updateDiscountCalculator);
bindInputs(["old-price", "new-price"], updatePriceChangeCalculator);
bindInputs(["interest-start", "interest-monthly", "interest-rate", "interest-years"], updateInterestCalculator);

updateSavingsCalculator();
updateBudgetCalculator();
updateDiscountCalculator();
updatePriceChangeCalculator();
updateInterestCalculator();
