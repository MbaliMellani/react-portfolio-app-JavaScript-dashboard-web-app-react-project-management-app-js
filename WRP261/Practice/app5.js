let actors = ["Saskia" , "Mbali", "Lebo", "Zeo", "Mike"];

let newArray = actors.map(item => item.length)
console.log(newArray);

let doubleNum = newArray.map(itemNum => itemNum * 2)
console.log(doubleNum);

let even = doubleNum.filter(itemNum => itemNum % 2===0)
console.log(`Even : `, even);

let odd = doubleNum.filter(itemNum=> itemNum % 2 !==0)
console.log(`Odd: `, odd);




