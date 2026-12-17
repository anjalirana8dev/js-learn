const bill      = document.querySelector("#bill");
const tip       = document.querySelector("#tip");
const tipLabel  = document.querySelector("#tip-label");
const people    = document.querySelector("#people");
const tipAmount = document.querySelector("#tip-amount");
const perPerson = document.querySelector("#per-person");
const error     = document.querySelector("#error");

const rupees = (n) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function update() {
  const b = Number(bill.value);
  const t = Number(tip.value);
  const p = Number(people.value);

  tipLabel.textContent = t + "%";

  // TODO 1
  if (b < 0 || p < 1) {
  error.textContent = "Bill can't be negative and people must be atleast 1.";
  error.hidden = false;
  tipAmount.textContent = rupees(0);
  perPerson.textContent = rupees(0);
  return;
} else {
  error.hidden = true;
}


  // TODO 2 
const tipValue = (b * t) / 100;
const totalPerPerson = (b + tipValue) / p;


  // TODO 3
  tipAmount.textContent = rupees(tipValue);
perPerson.textContent = rupees(totalPerPerson);
}

// TODO 4
bill.addEventListener("input", update);
tip.addEventListener("input", update);
people.addEventListener("input", update);

update();   