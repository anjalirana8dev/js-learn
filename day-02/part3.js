console.log(removeDuplicates([1, 2, 2, 3, 1]));
console.log(removeDuplicates(["a", "a", "a"]));
console.log(removeDuplicates([]));

console.log(toObject([["a", 1], ["b", 2]]));
console.log(toObject([["x", "hi"], ["x", "bye"]]));
console.log(toObject([]));

const people = [
  { name: "Asha", age: 31, city: "Pune" },
  { name: "Ravi", age: 25, city: "Delhi" },
  { name: "Meera", age: 42, city: "Pune" }
];

console.log(topN(people, 2));
console.log(topN(people, 1));
console.log(topN(people, 5));
console.log(people[0].name);

console.log(groupBy(people, "city"));
console.log(groupBy([1, 2, 3, 4, 5, 6], n => n % 2 === 0 ? "even" : "odd"));
console.log(groupBy(["apple", "avocado", "banana"], s => s[0]));
console.log(groupBy([], "city"));

const c = makeCounter();
console.log(c.increment());
console.log(c.increment());
console.log(c.decrement());
console.log(c.reset());
console.log(c.count);

const d = makeCounter(10);
console.log(d.increment());
console.log(d.reset());

const a = makeCounter(), b = makeCounter();
a.increment(); b.increment(); b.increment();
console.log(a.increment());
console.log(b.decrement());

function removeDuplicates(arr) {
  const result = [];
  for (const item of arr) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

function toObject(pairs) {
  const obj = {};
  for (const [key, value] of pairs) {
    obj[key] = value;
  }
  return obj;
}

function topN(people, n) {
  return [...people]
    .sort((a, b) => b.age - a.age)
    .slice(0, n)
    .map(p => p.name);
}

function groupBy(items, key) {
  const groups = {};
  for (const item of items) {
    const groupValue = typeof key === "function" ? key(item) : item[key];
    if (!groups[groupValue]) {
      groups[groupValue] = [];
    }
    groups[groupValue].push(item);
  }
  return groups;
}

function makeCounter(start = 0) {
  let count = start;
  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    reset() {
      count = start;
      return count;
    }
  };
}