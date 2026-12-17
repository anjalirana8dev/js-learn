const amountInput = document.querySelector("#amount");
const rateInput = document.querySelector("#rate");
const monthsInput = document.querySelector("#months");
const yearsHint = document.querySelector("#years");
const errorEl = document.querySelector("#error");

const emiEl = document.querySelector("#emi");
const principalEl = document.querySelector("#principal");
const interestEl = document.querySelector("#interest");
const totalEl = document.querySelector("#total");

const principalBar = document.querySelector("#principal-bar");
const interestBar = document.querySelector("#interest-bar");
const barText = document.querySelector("#bar-text");

const rupees = (n) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function resetOutputs() {
  emiEl.textContent = rupees(0);
  principalEl.textContent = rupees(0);
  interestEl.textContent = rupees(0);
  totalEl.textContent = rupees(0);
  principalBar.style.width = "0%";
  interestBar.style.width = "0%";
  barText.textContent = "Principal 0% · Interest 0%";
}

function update() {
  const P = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const n = Number(monthsInput.value);


  if (n > 0) {
    const years = n / 12;
    yearsHint.textContent = "= " + Number(years.toFixed(1)) + " years";
  } else {
    yearsHint.textContent = "";
  }

  
  if (
    amountInput.value.trim() === "" ||
    rateInput.value.trim() === "" ||
    monthsInput.value.trim() === "" ||
    P <= 0 ||
    n <= 0 ||
    annualRate < 0
  ) {
    errorEl.textContent =
      "Amount must be greater than 0";
    errorEl.hidden = false;
    resetOutputs();
    return;
  }

  errorEl.hidden = true;

  // Monthly interest rate
  const r = annualRate / 12 / 100;

  // EMI calculation (edge case: rate === 0)
  let emi;
  if (r === 0) {
    emi = P / n;
  } else {
    const factor = (1 + r) ** n;
    emi = (P * r * factor) / (factor - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  // Screen update
  emiEl.textContent = rupees(emi);
  principalEl.textContent = rupees(P);
  interestEl.textContent = rupees(totalInterest);
  totalEl.textContent = rupees(totalPayment);

  // Bonus bar: Principal % vs Interest %
  const principalPercent = (P / totalPayment) * 100;
  const interestPercent = (totalInterest / totalPayment) * 100;
  principalBar.style.width = principalPercent + "%";
  interestBar.style.width = interestPercent + "%";
  barText.textContent = `Principal ${principalPercent.toFixed(0)}% · Interest ${interestPercent.toFixed(0)}%`;
}

amountInput.addEventListener("input", update);
rateInput.addEventListener("input", update);
monthsInput.addEventListener("input", update);

update();
