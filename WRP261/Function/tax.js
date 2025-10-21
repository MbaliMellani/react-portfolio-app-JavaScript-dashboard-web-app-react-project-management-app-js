
const calculateTax = (salary) => {
    let taxRate;

   
    if (salary < 8000) {
        taxRate = 0.15;
    } else if (salary >= 8000 && salary < 12000) {
        taxRate = 0.20;
    } else {
        taxRate = 0.25;
    }

    const taxAmount = salary * taxRate;
    return taxAmount;
};


const salary = 15000;
const tax = calculateTax(salary);
console.log(`Tax for a salary of ${salary} is: ${tax}`);
