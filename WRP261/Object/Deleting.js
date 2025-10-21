let student1 = {
    name: 'Simba',
    surname: 'Zengeni',
    age: 25,
    getDetails: function() {
    return `Students details are: ${this.name} ${this.surname} aged ${this.age}`
    }
    }

    delete student1.age
    console.log(student1.getDetails());

    let student2 = Object.create(student1)

    student2.name = "Mike";
    student2.surname = "Doe"
    student2.age = 40
    student2.country = "South Africa"

    delete student2.age;

    console.log(student2.getDetails() +", and live in " + student2.country)