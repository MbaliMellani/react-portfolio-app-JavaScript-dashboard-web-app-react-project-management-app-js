let students = [
    { name: 'Zama' },
    { name: 'Mike' },
    { name: 'Lufuno' },
    { name: 'Mbali' },
    { name: 'Johusa' }
];

let newArray = students.map(item => item.name.length);
console.log(newArray);
console.log("\n\n");

let tripleNum = newArray.map(item => item * 3);
console.log(tripleNum);
console.log("\n\n");

let even = tripleNum.filter(itemNum => itemNum % 2 === 0);
console.log(`Even:`, even);

let odd = tripleNum.filter(itemNum => itemNum % 2 !== 0);
console.log(`Odd:`, odd);

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

let primeCheck = tripleNum.map(item => {
    return isPrime(item) ? `Prime: ${item}` : `Not Prime: ${item}`;
});

console.log(primeCheck);
console.log("\n\n");

let fib = Math.max(...tripleNum);
console.log(fib);
console.log("\n\n");

let fibSequence = [];

let a=0, b=1;

while (a < fib) {
fibSequence.push(a);
let f0= a + b;

a=b
b=f0;
}

console.log("Fibonacci Sequence",fibSequence)
console.log("\n\n\n")
/*
let total = tripleNum.reduce((sum, value) => sum + value, 0);
document.write(`Total of items: $` + total);
*/