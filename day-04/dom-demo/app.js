//    ----- 1. SELECT -----
const title = document.querySelector("#title");   
const note  = document.querySelector(".note");
const list  = document.querySelector("#list");
const form  = document.querySelector("#add-form");
const input = document.querySelector("#item");

//    ----- 2. CHANGE -----
title.textContent = "Hello, DOM";    
note.textContent  = "Loaded at " + new Date().toLocaleTimeString();

//    ----- 3. LISTEN -----
document.querySelector("#shout").addEventListener("click", () => {
  title.textContent = title.textContent.toUpperCase();
});

document.querySelector("#toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");   
});

//    ----- 4. CREATE -----
let items = ["Milk", "Bread"];

function render() {
  list.innerHTML = "";  
  for (const text of items) {
    const li = document.createElement("li");
    li.textContent = text;
    list.append(li);
  }
}
render();

//     ----- 5. FORMS -----
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (value === "") return;
  items.push(value);        
  render();                 
  input.value = "";
  input.focus();
});

//   ----- 6. DELEGATION -----
list.addEventListener("click", (event) => {
  if (event.target.tagName !== "LI") return;   
  event.target.classList.toggle("done");
});