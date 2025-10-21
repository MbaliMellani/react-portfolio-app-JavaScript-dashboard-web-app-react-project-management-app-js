let actors = ["Biblo", "Gandalf", "Nazgul","saula","abcdefghijkl"];

let newArray = actors.map(itemNum => item.length)
console.log(newArray)
console.log("\n\n\n")

let doubleNum = newArray.map(itemNum => itemNum * 2);
console.log(doubleNum);
console.log("\n\n\n")

let even = doubleNum.filter(itemNum => itemNum % 2===0);
console.log(`Even:`, even)

let odd = doubleNum.filter(itemNum => itemNum % 2 !==0);
console.log(`Odd:`, odd)