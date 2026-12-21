// --- App A: Click Counter ---

// 1. Select
const minusBtn = document.querySelector("#minus");
const plusBtn = document.querySelector("#plus");
const resetBtn = document.querySelector("#reset");
const countEl = document.querySelector("#count");

let count = 0;

// 2. Listen
plusBtn.addEventListener("click", function () {
  // 3. Read & 4. Compute
  count = count + 1;
  // 5. Write
  updateCount();
});

// 2. Listen
minusBtn.addEventListener("click", function () {
  // 3. Read & 4. Compute
  if (count > 0) {
    count = count - 1;
  }
  // 5. Write
  updateCount();
});

// 2. Listen
resetBtn.addEventListener("click", function () {
  // 4. Compute
  count = 0;
  // 5. Write
  updateCount();
});

// 5. Write
function updateCount() {
  countEl.textContent = count;
  countEl.classList.toggle("green", count >= 10);
}


// --- App B: Character Counter ---

// 1. Select
const textInput = document.querySelector("#text-input");
const charCount = document.querySelector("#char-count");

const limit = 140;

// 2. Listen
textInput.addEventListener("input", function () {
  // 3. Read
  const length = textInput.value.length;

  // 4. Compute
  const extra = length - limit;

  // 5. Write
  if (extra > 0) {
    charCount.textContent = length + " / " + limit + " · delete " + extra;
  } else {
    charCount.textContent = length + " / " + limit;
  }

  charCount.classList.toggle("red", extra > 0);
  textInput.classList.toggle("red-border", extra > 0);
});
