function countdown(from){
    let current = from;
    return () => {
        if(current < 0) return null;
        const val = current;
        current--;
        return val;
    };
}

const next = countdown(3);
console.log(next());  // 3
console.log(next());   // 2
console.log(next());   // 1
console.log(next());  // 0
console.log(next());  // null
console.log(next());  // null


function groupByLength(words){
    return words.reduce((acc, word) => {
        const len = word.length;
        if(!acc[len]){
            acc[len] = [];
        }
        acc[len].push(word);
        return acc;
    }, {});
}

console.log(groupByLength(["a", "bb", "cc", "ddd"]));  // { "1": ["a"], "2": ["bb", "cc"], "3": ["ddd"] }
console.log(groupByLength([]));                         // {}



function debounceLog(delayMs){
    let timerId = null;
    return (msg) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            console.log(msg);
        }, delayMs);
    };
}
const log = debounceLog(300);
log("h");
log("he"); 
log("hel"); 
log("hello");