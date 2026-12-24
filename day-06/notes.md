## Snippet A
Prediction: I think first console give string, second give false and third give true because dataset save value as string.
Actual output: string, false, true.

Question: Where could using li.dataset.index cause trouble?
Answer: Because li.dataset.index is a string ("2") and not a number (2)comparing it with array index using === will give false and task will not match. Also if we add 1 like li.dataset.index + 1 will become "21" instead of 3. So we should convert it using Number(li.dataset.index) first.


## Snippet B
Prediction: I think both will print true.
Actual output: undefined, true
What I misunderstood: string cannot store extra property like .done so task.done give undefined. Object can store multiple values so task2.done give true.

Question: What kind of value does a to-do item have to be?
Answer: It must be an object because only object can remember both text and done status together.


## Snippet C
Prediction (Part 1): I think it will print 3 because setup() runs 3 times.
Actual output (Part 1): 3
Result: My prediction was correct.

Prediction (Part 2): I think it will print 1 because same named function countClick is passed 3 times.
Actual output (Part 2): 1
Result: My prediction was correct.

Question: Why are the two numbers different? Where in a program would calling addEventListener be dangerous?
Answer: Part 1 give 3 because every time setup() runs it creates a new anonymous function so 3 listeners get added. Part 2 give 1 because it uses the same named function countClick so browser ignores duplicates. Calling addEventListener inside a function that runs many times is dangerous because one click can trigger the action many times.


## Snippet D
Prediction: I think both filter and splice will remove "y" from the original array.
Actual output: a = ["x", "y", "z"], b = ["x", "z"] | c = ["x", "z"]
What I misunderstood: filter() does not change the original array it return a new array. splice() directly changes the original array.

Question: Which method leaves the original array alone? With that method, what do you have to do with the result for the change to stick?
Answer: filter() leaves the original array alone. To make the change stick we have to save the returned new array back into the variable.




## Exercise 2 - Step 1: Judge before you run

- Add a task: I think it will show up properly in the list.
- Click a task: I think a line will appear on the text (crossed out).
- Click ×: I think that task will be removed from the list.
- Suspicious line: None yet.

### Bug 1
- **What I saw:** When I add task, it is showing `undefined` instead of task name.
- **Where:** `app.js` line 16 (`tasks.push(text);`)
- **Why:** In `tasks` array we should push an object `{ text, done }` but code was pushing only string. So `task.text` is coming `undefined`.
- **Fix:** I changed `tasks.push(text);` to `tasks.push({ text: text, done: false });`.


### Bug 2
- **What I saw:** When I click on task text, line is not coming and task is not marking done.
- **Where:** `app.js` line 35 to 50 (`list.addEventListener` is inside `render()`).
- **Why:** Every time `render()` runs, it add one more click listener on list. After 1 first render and 3 tasks, there is 4 listeners so 1 click change `done` 4 times (`false → true → false → true → false`).
- **Fix:** I close `render()` at line 34 and moved `list.addEventListener("click", ...)` outside of `render()` so it run only one time.


### Bug 3
- **What I saw:** When I click on `×` button, nothing is happening and task is not deleting.
- **Where:** `app.js` line 39 (`const index = event.target.dataset.index;`) and line 41 (`return i !== index;`).
- **Why:** `dataset.index` gives a string like `"1"` but `i` is a number like `1`. Because we used `!==`, `1 !== "1"` is always `true`, so no task got removed.
- **Fix:** I changed line 39 to `const index = Number(event.target.dataset.index);` so both become numbers.


### Bug 4
- **What I saw:** When I add HTML like `<b>Test</b>` it shows as bold HTML instead of plain text.
- **Where:** `app.js` line 29 (`li.innerHTML = task.text + ...`).
- **Why:** Using `innerHTML` with user input can run HTML or JS code.
- **Who gets hurt (XSS):** In a real app like a shared list, text can come from another person. With `innerHTML` their code runs in my browser and can harm my account. This attack is called XSS (cross-site scripting).
- **Fix:** I changed `innerHTML` to `textContent` and created the delete button using `document.createElement("button")`.


## Step 4: Judging questions

1. **Which bug would a quick test have missed? What test will I always run?**
   A quick test like add one task and click it once will miss Bug 2 and Bug 4. Because Bug 2 only show properly when we add more task and click again and Bug 4 (`innerHTML`) only show if someone type HTML text. From now on I will always add multiple task click and delete them many times and also test with HTML input like `<b>Test</b>`.

2. **The AI said "this works". Write one message back to it:**
   No, this is not working properly. When I add task it show `undefined` clicking on task stop working after adding more tasks delete button do nothing because index is string instead of number and `innerHTML` is not safe for user text. Please fix these bugs.

3. **Why are bugs that get worse over time the most dangerous ones to ship?**
   Bug 2 get worse the more we use the app because every `render()` add one extra click listener. This type of bug look totally fine in starting so it pass quick test easily and then break later when real user use the app for long time.



## Follow-up question: `tasks["1"]` vs `Number(...)`

- **Question:** Why did delete code need `Number(...)`, but the "done" code (`tasks[event.target.dataset.index]`) worked with string?
- **Answer:** Because in JavaScript `tasks["1"]` still give the item at index 1 so it work fine even with string `"1"`. But in delete code we use `!==`, which check both value and type. Number `1` and string `"1"` are different types so `1 !== "1"` is always true and nothing get deleted. That is why we need to convert it using `Number(...)`.



