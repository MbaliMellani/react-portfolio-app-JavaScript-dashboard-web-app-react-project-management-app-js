let student = {
    name: 'Simba',
    surname: 'Zengeni',
    age: 25,
    getDetails: function() {
    return `Students details are: ${this.name} ${this.surname} aged ${this.age}`
    }
    }
    student.nationality = 'South African';
    console.log(student);
    console.log(`${student.getDetails()} is ${student.nationality}`);