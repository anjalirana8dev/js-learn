// To-do part 2: delete and done.
// An AI assistant wrote this file. It says "this works". Does it?

const form = document.querySelector("#form");
const input = document.querySelector("#input");
const count = document.querySelector("#count");
const list = document.querySelector("#list");

// each task is an object: { text: "Buy milk", done: false }
let tasks = [];

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  render();
  input.value = "";
  input.focus();
});

function render() {
  list.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    li.className = task.done ? "item done" : "item";
    li.dataset.index = index;
    li.textContent = task.text + " ";
    const delBtn = document.createElement("button");
    delBtn.className = "delete";
    delBtn.dataset.index = index;
    delBtn.textContent = "×";
    li.append(delBtn);

    list.append(li);
  });

  count.textContent = tasks.length === 1 ? "1 task" : tasks.length + " tasks";
}

// one listener on the list handles every task (event delegation)
list.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    const index = Number(event.target.dataset.index);
    tasks = tasks.filter(function (task, i) {
      return i !== index;
    });
    render();
    return;
  }

  if (event.target.tagName === "LI") {
    const task = tasks[event.target.dataset.index];
    task.done = !task.done;
    render();
  }
});

render();
