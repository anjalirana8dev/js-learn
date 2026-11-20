// Test cases (with expected outputs)
console.log(isPalindrome("Race car")); // true
console.log(isPalindrome("hello"));    // false
console.log(isPalindrome(""));         // true
console.log(isPalindrome("Madam"));    // true
console.log(isPalindrome("nurses run")); // true

console.log(reverseWords("the quick fox")); // "fox quick the"
console.log(reverseWords("hello world"));   // "world hello"
console.log(reverseWords("one"));           // "one"

const student = { name: "Meera", marks: [78, 92, 85] };
console.log(average(student)); // 85
console.log(average({ name: "Ravi", marks: [100, 80] })); // 90
console.log(average({ name: "Asha", marks: [60, 70, 80] })); // 70

// Functions
function isPalindrome(str) {
  const clean = str.toLowerCase().replaceAll(" ", "");
  const reversed = clean.split("").reverse().join("");
  return clean === reversed;
}

function reverseWords(str) {
  return str.split(" ").reverse().join(" ");
}

function average(student) {
  let total = 0;
  for (const mark of student.marks) {
    total += mark;
  }
  return total / student.marks.length;
}