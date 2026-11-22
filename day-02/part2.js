function countBy(arr, fn) {
  const counts = {};
  for (const item of arr) {
    const key = fn(item);
    if (!counts[key]) {
      counts[key] = 0;
    }
    counts[key] += 1;
  }
  return counts;
}

function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function oldest(people) {
  if (people.length === 0) return null;
  let best = people[0];
  for (const p of people) {
    if (p.age > best.age) {
      best = p;
    }
  }
  return best.name;
}

console.log(countBy([1, 2, 3, 4, 5], n => n % 2 === 0 ? "even" : "odd"));
console.log(countBy([], n => n));
console.log(countBy(["a", "bb", "c"], s => s.length));

console.log(chunk([1, 2, 3, 4, 5], 2));
console.log(chunk([], 3));
console.log(chunk([10, 20, 30, 40], 2));

console.log(oldest([{ name: "A", age: 3 }, { name: "B", age: 9 }, { name: "C", age: 9 }]));
console.log(oldest([]));
console.log(oldest([{ name: "Ravi", age: 25 }, { name: "Meera", age: 42 }]));