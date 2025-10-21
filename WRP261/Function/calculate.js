// Function to calculate bonus and total salary
let calculateBonus = (salary, yearsOfService) => {
    let bonus = 0;

    // Calculate 5% bonus
    if (yearsOfService >=5) {
        bonus = salary * 0.05; 
    }

    // Total salary after bonus
    const totalSalary = salary + bonus; 
    return { bonus, totalSalary }; 
};


// Main function to run the program
let main = async () => {
    const salaryInput = await read("Enter your salary: ");
    const yearsOfServiceInput = await read("Enter your years of service: ");

  
    const salary = parseInt(salaryInput);
    const years= parseInt(yearsOfServiceInput, 10);

    // Calculate bonus and total salary
    const { bonus, totalSalary } = calculateBonus(salary, years);

    // Print the results
    console.log(`Bonus Amount: ${bonus.toFixed(2)}`);
    console.log(`Total Salary after Bonus: ${totalSalary.toFixed(2)}`);
};


console.log(calculateBonus)
