// sumTo(n): add up 1..n with a loop.   sumTo(10) → 55, sumTo(0) → 0
function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}

// countVowels(str): how many a e i o u, any case.   "JavaScript" → 3
function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if (vowels.includes(ch)){
        count++;
    }
  }
  return count;
}

// max(arr): the largest number, without Math.max.   [3, 9, 2] → 9, [] → undefined
function max(arr) {
  if (arr.length === 0) return undefined;
  let biggest = arr[0];
  for (const n of arr) {
    if(n > biggest){
        biggest = n;
    }
  }
  return biggest;
}

console.log(sumTo(10), sumTo(0));              // 55 0
console.log(countVowels("JavaScript"));         // 3
console.log(max([3, 9, 2]), max([]));           // 9 undefined

console.log(sumTo(5), sumTo(1));                 // 15 1
console.log(countVowels("AEIOU"), countVowels("sky")); // 5 0
console.log(max([-5, -2, -10]), max([42]));      // -2 42