function filterBy(arr, test) {
  const out = [];
  for (const item of arr) {
    if(test(item)){
      out.push(item);
    }
  }
  return out;
}

function pipe(...fns) {
  return (input) => {
    let value = input;
    for (const fn of fns) {
      value = fn(value);
    }
    return value;
  };
}

function memoize(fn) {
  const cache = {};
  return (n) => {
    if (n in cache) return cache[n];
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

console.log(filterBy([1, 2, 3, 4], n => n % 2 === 0));          // [2, 4]
const slugify = pipe(s => s.trim(), s => s.toLowerCase(), s => s.replaceAll(" ", "-"));
console.log(slugify("  Hello Big World "));                     // "hello-big-world"
let calls = 0;
const slowSquare = memoize(n => { calls++; return n * n; });
slowSquare(4); slowSquare(4); slowSquare(5);
console.log(calls);                                             // 2


// 1. filterBy 
console.log(filterBy([10, 25, 30, 45], n => n > 20));        // [25, 30, 45]
console.log(filterBy(["hi", "hello", "hey"], s => s.length > 2)); // ["hello", "hey"]

// 2. pipe
const addTaxAndRound = pipe(n => n * 1.18, n => Math.round(n));
console.log(addTaxAndRound(100));                            // 118
const ttrim = pipe(s => s.trim(), s => s.toUpperCase());
console.log(ttrim("  anjali  "));                         // "ANJALI"

// 3. memoize 
let doubleCalls = 0;
const fastDouble = memoize(n => { doubleCalls++; return n * 2; });
console.log(fastDouble(10), fastDouble(10));                 // 20 20
console.log(doubleCalls);                                    // 1