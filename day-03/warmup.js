const shout = (s) => s.toUpperCase() + "!";
const whisper = (s) => s.toLowerCase() + "...";

// 1. Passing a function IN: "apply this to every item"
function applyToAll(arr, fn) {
  //const out = [];
  //for (const item of arr) out.push(fn(item));
  //return out;
  return arr.map(fn);
}
console.log(applyToAll(["hi", "bye"], shout));     // ["HI!", "BYE!"]
console.log(applyToAll(["hi", "bye"], whisper));   // ["hi...", "bye..."]


// 2. Returning a function OUT: "make me a function that…"
function makeMultiplier(by) {
  return (n) => n * by;    
}  
const double = makeMultiplier(2);
const double2 = makeMultiplier(2);
console.log(double === double2);                   //false
const triple = makeMultiplier(3);
console.log(double(5), triple(5));                 // 10 15



// 3. Both at once: a function that takes a function and returns a function
function once(fn) {
  let done = false;
  return (...args) => {
    if (done) return undefined;
    done = true;
    return fn(...args);
  };
}
const init = once(() => console.log("setting up"));
init();   // setting up
init();   // (nothing)
init();   // (nothing)



// 4. Copies vs references, one more time, now with a function in the middle
function addItem(list, item) {
  list.push(item);         
  return list;
}
function addItemSafely(list, item) {
  return [...list, item];   
}
const a = [1];
addItem(a, 2);
console.log(a);       // [1, 2]
const b = [1];
const c = addItemSafely(b, 2);
console.log(b, c);    // [1] [1, 2]


const fns = [shout, whisper, s => s.length];
console.log(fns.map(f => f("hi")));      //[ 'HI!', 'hi...', 2 ]



