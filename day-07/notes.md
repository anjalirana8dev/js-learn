## Piece A: adding two inputs

- **What it prints:** It print `"23"` (as a string), not number `5`.
- **The line that's wrong:** `const total = a.value + b.value;`
- **Why it's wrong:** Input `.value` always give a string even if we put a number in it. So `"2" + "3"` join together and become `"23"` instead of adding.
- **How I'd fix it:** Convert both `a.value` and `b.value` into number using `Number(...)` before adding them, like `const total = Number(a.value) + Number(b.value);`.



## Piece B: marking a task done

- **What it prints:** First log print `"done"` and second log print `""` (empty string).
- **The line that's wrong:** `event.target.classList.toggle("done");`
- **Why it's wrong:** When click happen it only add the `"done"` class on the `<li>` element, it do not change `task.done` from `false` to `true` in the `tasks` array. So when `render()` run again `task.done` is still `false` so the `if (task.done)` condition fail and the class do not get added.
- **How I'd fix it:** Inside the click listener, first update `done` in the `tasks` array using `dataset.index`, and then call `render()`: `const index = event.target.dataset.index; tasks[index].done = !tasks[index].done; render();`



## Piece C: adding an item

- **What it prints:** It print `3`, not `2`.
- **The line that's wrong:** Inside `render()` it is missing a line to clear `ul` before adding new `<li>` items.
- **Why it's wrong:** Because `ul` is not cleared when `render()` run the second time it keep the old `<li>a</li>` and add `<li>a</li>` and `<li>b</li>` again. So total become 3 (`a`, `a`, `b`).
- **How I'd fix it:** Clear `ul` at the start of `render()` using `ul.innerHTML = "";` before the `forEach` loop.




## Score
- **Score:** 2 / 3 (Piece A and B was right, Piece C I missed).
- **What I missed in Piece C:** I forget to check if `render()` clear the `ul` list first or not before adding new `li`.



