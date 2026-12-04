function charFrequency(str){
  let counts = {};
  let lower = str.toLowerCase();

  for(let i=0; i<lower.length; i++){
    let char = lower[i];
    if((char >= "a" && char <= "z") || (char >= "0" && char <= "9")){
      if(counts[char]){
        counts[char] = counts[char] + 1;
      }else{
      counts[char] = 1;
    }
  }
}
 return counts;
}

console.log(charFrequency("Hello"));          // { h: 1, e: 1, l: 2, o: 1 }
console.log(charFrequency("A a, b!"));        // { a: 2, b: 1 }
console.log(charFrequency(""));               // {}
console.log(charFrequency("2024 2024"));       // { '0': 2, '2': 4, '4': 2 }
