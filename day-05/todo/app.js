// 1. Select
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const count = document.querySelector("#count");
const list = document.querySelector("#list");

let tasks = [];

// 2. Listen
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // 3. Read
  const text = input.value.trim();

  // 4. Compute
  if (text === "") {
    return;
  }

  tasks.push(text);

  // 5. Write
  showTasks();
  input.value = "";
  input.focus();
});

function showTasks() {
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement("li");
    li.classList.add("item");
    li.textContent = tasks[i];
    list.appendChild(li);
  }

  if (tasks.length === 1) {
    count.textContent = "1 task";
  } else {
    count.textContent = tasks.length + " tasks";
  }
}
