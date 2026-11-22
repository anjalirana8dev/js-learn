// Prediction: 2
const x = { n: 1 };
function bump(o) { o.n++; }
bump(x);
console.log(x.n);    //Output - 2


// Prediction: 99
const y = { n: 1 };
function replace(o) { o = { n: 99 }; }
replace(y);
console.log(y.n);    //Output - 1
// Explanation: Reassigning o = { n: 99 } only points the local parameter o to a new object; the original variable y still points to { n: 1 }.


// Prediction: true [1, 2, 3]
const arr = [3, 1, 2];
const sorted = arr.sort();
console.log(arr === sorted, sorted);  //Output - true [1, 2, 3]


// Prediction: [1, 9, 10]
console.log([10, 9, 1].sort());  //Output - [1, 10, 9]
// Explanation: Without a compare function .sort() converts numbers into strings and sorts them alphabetically ("10" comes before "9" because "1" comes before "9").


// Prediction: [0, 1, 2]
const fns = [];
for (let i = 0; i < 3; i++) fns.push(() => i);
console.log(fns.map(f => f()));  //Output - [0, 1, 2]


// Prediction: [3, 3, 3]
const fns2 = [];
for (var i = 0; i < 3; i++) fns2.push(() => i);
console.log(fns2.map(f => f()));   //Output - [3, 3, 3]