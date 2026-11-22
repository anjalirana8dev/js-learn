const people = [
  { name: "Asha", age: 31, city: "Pune" },
  { name: "Ravi", age: 25, city: "Delhi" },
  { name: "Meera", age: 42, city: "Pune" },
];

const names = people.map(p => p.name);
console.log(names);

const inPune = people.filter(p => p.city === "Pune");
console.log(inPune.length);

const ravi = people.find(p => p.name === "Ravi");
console.log(ravi.age);

const totalAge = people.reduce((sum, p) => sum + p.age, 0);
console.log(totalAge);

const byAge = [...people].sort((a, b) => a.age - b.age);
console.log(byAge[0].name);

const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);

const s = "hi";
let t = s;
t = t + "!";
console.log(s);

const { name, city } = people[0];
console.log(name, city);

const c = { ...people[0] };
c.name = "X";
console.log(people[0].name);

const d = people[0];
d.name = "Y";
console.log(people[0].name);