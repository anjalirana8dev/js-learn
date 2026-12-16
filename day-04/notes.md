# Day 03 Revision Notes

### 1. What is a closure?
A closure is when inner function remembers variables from outer function, even after outer function finish running. 
- **Used in repo:** `countdown` function in `day-03/part3.js`.

### 2. What is a higher-order function?
Higher-order function is a function that take another function as input, or returns a new function as output. 
- **Used in repo:** `filterBy` and `pipe` functions in `day-03/part2.js`.

### 3. What does a debounce function do, and why would a search box need one?
Debounce function waits for some time before running, and if we call it again before time finish, it cancels old timer and start new one. Search box need this so it does not send request on every single letter while user is still typing fast.
- **Used in repo:** `debounceLog` function in `day-03/part3.js`.

### 4. What is memoization?
Memoization mean saving old answer in a small notebook (cache) so function don't have to calculate same thing again. If we give same input second time it directly give saved answer fast.
- **Used in repo:** `memoize` function in `day-03/part2.js`.

### 5. Pass by value vs pass by reference — what happens when you hand a number to a function, and what happens when you hand an array?
When we pass a number to function JavaScript sends a copy of it, so changing it inside function does not change original number. When we pass an array JavaScript sends its reference, so changing it inside function will also change the original array.
- **Used in repo:** Tested this in `day-03/warmup.js` experiments.

### 6. What is `reduce` for, and when would you pick it over a loop?
`reduce` take a full array and put all items together into one single thing like one total number or one object. 
- **Used in repo:** `groupByLength` function in `day-03/part3.js`.
