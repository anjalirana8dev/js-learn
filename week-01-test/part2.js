//Problem 1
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
 

//Problem 2
function makeBankAccount(initial = 0){
  let currentBalance = initial;
  let records = [];

  return{
    deposit : function (amount){
      currentBalance = currentBalance + amount;
      records.push({type:"deposit", amount:amount});
      return currentBalance;
    },

    withdraw : function (amount){
      if(amount > currentBalance){
        return currentBalance;
      }
      currentBalance = currentBalance - amount;
      records.push({type:"withdraw", amount:amount});
      return currentBalance;
    },

    balance : function(){
      return currentBalance;
    },

    history : function(){
      return [...records];
    }
  };
}

const acc = makeBankAccount(100);
console.log(acc.deposit(50));      //150
console.log(acc.withdraw(30));     //120
console.log(acc.withdraw(500));    //120
console.log(acc.balance());        //120
console.log(acc.history());      //[ { type: 'deposit', amount: 50 }, { type: 'withdraw', amount: 30 } ]

acc.history().push("x");
console.log(acc.history().length);   //2
console.log(acc.balance);            //[Function: balance]
console.log(acc.amount);             //undefined

const empty = makeBankAccount();
console.log(empty.withdraw(1));      //0
console.log(empty.history());        //[]
