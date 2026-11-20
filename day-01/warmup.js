function greet(name) {
  const message = "Hello, " + name + "!";
  return message;
}

console.log(greet("Asha"));   
console.log(greet("Ravi"));   

function countdown(from) {
  const result = [];             
  for (let i = from; i > 0; i--) {
    result.push(i);               
  }
  return result;
}

console.log(countdown(5));      

function label(score) {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  return "C";
}

console.log(label(92), label(80), label(10));   


const student = { name: "Meera", marks: [78, 92, 85] };
console.log(student.name);        
console.log(student.marks[1]);    
console.log(student.marks.length);  