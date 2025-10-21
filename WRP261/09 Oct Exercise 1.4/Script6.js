let sum =0;
let i = 1;

while (i <= 100) {
    if(i % 7 ===0) {
        sum +=i;
        
    }
    i++;
}
console.log("Sum of numbers divisible by 7:" + sum);